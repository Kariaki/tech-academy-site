
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useSearchParams, useRouter } from 'next/navigation';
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

// const COURSE_AMOUNT_NGN = 10000; // Example: 10,000 NGN - Commented out as payment is disabled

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

  async function onSubmit(data: RegistrationFormData) {
    setIsSubmitting(true);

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
          if (Object.keys(errorData).length === 0 && errorData.constructor === Object) {
            console.error('Registration failed: Server returned an empty JSON object.');
            errorDescription = 'Registration failed. Server returned an unexpected response.';
          } else {
            console.error('Registration failed (parsed JSON):', errorData);
          }
        } catch (e) {
          const errorText = await registrationResponse.text();
          errorDescription = `Registration failed. Server error (Status: ${registrationResponse.status}). Could not parse JSON response.`;
          console.error('Registration server returned non-JSON response:', errorText.substring(0, 500));
        }
        toast({ title: 'Registration Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      
      const registrationData = await registrationResponse.json();
      toast({ title: 'Registration Successful!', description: `Welcome, ${registrationData.user?.firstName || data.firstName}! Your account has been created.`, variant: 'default' });
      
      // Redirect to dashboard after successful registration (payment part is skipped)
      router.push('/dashboard/learner');
      setIsSubmitting(false); // Set submitting to false before redirecting or after a small delay if preferred


      // Step 2: Initiate Paystack Transaction (get authorization_url) - COMMENTED OUT
      /*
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
          if (Object.keys(errorData).length === 0 && errorData.constructor === Object) {
             console.error('Paystack initiation failed: Server returned an empty JSON object.');
             errorDescription = 'Payment initialization failed. Server returned an unexpected response.';
          } else {
            console.error('Paystack initiation failed (parsed JSON):', errorData);
          }
        } catch (e) {
          const errorText = await paystackInitResponse.text();
          errorDescription = `Payment initialization server error (Status: ${paystackInitResponse.status}). Could not parse JSON.`;
          console.error("Paystack initiation returned non-JSON response:", errorText.substring(0, 500));
        }
        toast({ title: 'Payment Initialization Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      const paystackInitData = await paystackInitResponse.json();

      if (paystackInitData.authorization_url) {
        router.push(paystackInitData.authorization_url);
        // setIsSubmitting will effectively remain true as the page navigates away.
        // If the user comes back, the form state would be fresh.
      } else {
        toast({ title: 'Payment Setup Error', description: 'Missing authorization URL from Paystack. Please try again.', variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      */

    } catch (error) {
      console.error('Full submission error:', error);
      toast({ title: 'Error', description: 'An unexpected error occurred. Please try again.', variant: 'destructive' });
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-15rem)] py-12">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-primary">Join Academia</CardTitle>
          <CardDescription className="text-foreground/70">
            Register for {courseName === 'Unknown Course' ? 'a course' : `"${courseName}"`} and start your learning journey.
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
                      <Input type="tel" placeholder="123-456-7890" {...field} disabled={isSubmitting} />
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
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Enroll Now'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

