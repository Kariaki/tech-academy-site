
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useSearchParams, useRouter } from 'next/navigation';
import { usePaystackPayment } from 'react-paystack';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { registrationSchema, type RegistrationFormData } from '@/schemas/registrationSchema'; 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const COURSE_AMOUNT_NGN = 10000; // Example: 10,000 NGN

// IMPORTANT: Add your Paystack Public Key to .env.local as NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY
const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;

interface PaystackConfig {
  reference: string;
  email: string;
  amount: number; // Amount in kobo
  publicKey: string;
}

export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseNameParam = searchParams.get('course');
  
  const courseName = courseNameParam && courseNameParam.trim() !== '' ? courseNameParam.trim() : 'Unknown Course';

  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
    },
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [paymentConfig, setPaymentConfig] = React.useState<PaystackConfig | null>(null);
  
  const initializePayment = usePaystackPayment(paymentConfig as PaystackConfig);

  const handlePaymentSuccess = async (transaction: any) => {
    toast({ title: 'Payment Successful (Client)', description: `Reference: ${transaction.reference}. Verifying...` });
    setIsSubmitting(true); // Keep submitting true while verifying

    try {
      const verifyResponse = await fetch('/api/paystack/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference: transaction.reference }),
      });

      const verifyData = await verifyResponse.json();

      if (verifyResponse.ok && verifyData.status === 'success') {
        toast({ title: 'Payment Verified!', description: 'Enrollment complete. Redirecting to dashboard...' });
        // TODO: Redirect to a learner dashboard or course page
        router.push('/dashboard/learner'); 
      } else {
        toast({ title: 'Payment Verification Failed', description: verifyData.message || 'Could not verify payment. Please contact support.', variant: 'destructive' });
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      toast({ title: 'Verification Error', description: 'An error occurred while verifying payment. Contact support.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentClose = () => {
    toast({ title: 'Payment Popup Closed', description: 'You can try paying again if you wish.', variant: 'default' });
    setIsSubmitting(false);
  };
  
  React.useEffect(() => {
    if (paymentConfig && paymentConfig.publicKey && paymentConfig.reference) {
      initializePayment(handlePaymentSuccess, handlePaymentClose);
    }
  }, [paymentConfig, initializePayment]);


  async function onSubmit(data: RegistrationFormData) {
    setIsSubmitting(true);

    if (!PAYSTACK_PUBLIC_KEY) {
      toast({ title: 'Configuration Error', description: 'Paystack public key is not set. Payment cannot proceed.', variant: 'destructive' });
      console.error('NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY is not set in environment variables.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Step 1: Register User
      const registrationResponse = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, courseName: courseName }),
      });

      if (!registrationResponse.ok) {
        let errorDescription = 'An unknown error occurred during registration.';
        try {
          const errorData = await registrationResponse.json();
          errorDescription = errorData.message || JSON.stringify(errorData) || 'Failed to register. Please try again.';
          console.error('Registration failed (parsed JSON):', errorData);
        } catch (e) {
          const errorText = await registrationResponse.text();
          errorDescription = `Registration failed. Server error (Status: ${registrationResponse.status}).`;
          console.error('Registration server returned non-JSON response:', errorText.substring(0, 500));
        }
        toast({ title: 'Registration Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      
      toast({ title: 'Registration Complete!', description: `Welcome, ${data.firstName}! Proceeding to payment.`, variant: 'default' });

      // Step 2: Initiate Paystack Transaction (get reference, email, amountInKobo)
      const paystackInitResponse = await fetch('/api/paystack/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: COURSE_AMOUNT_NGN,
          email: data.email,
          courseName: courseName,
        }),
      });

      if (!paystackInitResponse.ok) {
        let errorDescription = 'Failed to initialize payment with Paystack.';
        try {
          const errorData = await paystackInitResponse.json();
          errorDescription = errorData.message || JSON.stringify(errorData) || 'Could not get payment details from Paystack.';
          console.error('Paystack initiation failed (parsed JSON):', errorData);
        } catch (e) {
          const errorText = await paystackInitResponse.text();
          errorDescription = `Payment initialization server error (Status: ${paystackInitResponse.status}).`;
          console.error("Paystack initiation returned non-JSON response:", errorText.substring(0, 500));
        }
        toast({ title: 'Payment Initialization Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      const paystackInitData = await paystackInitResponse.json();

      if (paystackInitData.reference && paystackInitData.email && paystackInitData.amountInKobo) {
        setPaymentConfig({
            reference: paystackInitData.reference,
            email: paystackInitData.email,
            amount: paystackInitData.amountInKobo,
            publicKey: PAYSTACK_PUBLIC_KEY,
        });
        // The useEffect will call initializePayment now
      } else {
        toast({ title: 'Payment Setup Error', description: 'Missing necessary details from Paystack. Please try again.', variant: 'destructive' });
        setIsSubmitting(false);
      }

    } catch (error) {
      console.error('Full submission/payment error:', error);
      toast({ title: 'Error', description: 'An unexpected error occurred. Please try again.', variant: 'destructive' });
      setIsSubmitting(false);
    }
    // setIsSubmitting will be handled by onSuccess/onClose or if an error occurs earlier
  }

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-15rem)] py-12">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-primary">Join Academia</CardTitle>
          <CardDescription className="text-foreground/70">
            Register for {courseName === 'Unknown Course' ? 'a course' : `"${courseName}"`} and start your learning journey.
            {!PAYSTACK_PUBLIC_KEY && (
              <p className="text-red-500 text-xs mt-2">Payment system is currently unavailable. Administrator: Please set NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY.</p>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john.doe@example.com" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number (Optional)</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="123-456-7890" {...field} disabled={isSubmitting || !PAYSTACK_PUBLIC_KEY} />
                    </FormControl>
                    <FormDescription>
                      We'll use this to send important updates if provided.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormItem>
                <FormLabel>Course</FormLabel>
                <FormControl>
                  <Input value={courseName} readOnly disabled className="bg-muted/50"/>
                </FormControl>
                <FormDescription>
                  You are registering for this course.
                </FormDescription>
              </FormItem>
              <p className="text-xs text-muted-foreground">
                By registering, you agree to our{' '}
                <Link href="/terms-of-service" className="underline hover:text-accent">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy" className="underline hover:text-accent">
                  Privacy Policy
                </Link>.
              </p>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isSubmitting || !PAYSTACK_PUBLIC_KEY}>
                {isSubmitting ? 'Processing...' : `Enroll & Pay ${COURSE_AMOUNT_NGN} NGN`}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
