
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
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
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

// Define a placeholder amount for the course.
// Paystack expects the amount in the smallest currency unit (kobo for NGN).
// The API /api/paystack/initiate will handle conversion from NGN to kobo if amount is sent in NGN.
const COURSE_AMOUNT_NGN = 10000; // Example: 10,000 NGN

export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseNameParam = searchParams.get('course');
  
  // Ensure courseName is a non-empty string, default if not present or invalid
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
      const registrationResponse = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          courseName: courseName,
        }),
      });

      if (registrationResponse.ok) {
        // const registrationData = await registrationResponse.json(); // You might use this if needed
        toast({ title: 'Registration Step 1 Complete!', description: `Welcome, ${data.firstName}! Proceeding to payment.`, variant: 'default' });

        // Now, initiate Paystack payment
        try {
          const paystackResponse = await fetch('/api/paystack/initiate', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              amount: COURSE_AMOUNT_NGN, // Send amount in NGN, API will convert to kobo
              email: data.email,
              courseName: courseName,
            }),
          });

          if (paystackResponse.ok) {
            const paystackData = await paystackResponse.json();
            if (paystackData.authorizationUrl) {
              // Redirect to Paystack's checkout page
              window.location.href = paystackData.authorizationUrl;
            } else {
              toast({ title: 'Payment Initialization Failed', description: 'Could not get payment link from Paystack. Please check server logs.', variant: 'destructive' });
              setIsSubmitting(false);
              return; // Stop execution
            }
          } else {
            let errorDescription = 'Something went wrong with Paystack.';
            try {
              const contentType = paystackResponse.headers.get("content-type");
              if (contentType && contentType.includes("application/json")) {
                const errorData = await paystackResponse.json();
                if (errorData && errorData.message) {
                  errorDescription = errorData.message;
                  console.error('Paystack initiation failed (parsed JSON):', errorData);
                } else if (errorData && Object.keys(errorData).length === 0 && errorData.constructor === Object) {
                    errorDescription = 'Payment initialization failed: The server returned an empty error response. Please check server logs.';
                    console.error('Paystack initiation failed: Server returned an empty JSON object.', JSON.stringify(errorData));
                } else {
                    errorDescription = 'Payment initialization failed: The server sent an unexpected error format. Please check server logs.';
                    console.error('Paystack initiation failed: Server returned non-standard JSON error.', JSON.stringify(errorData));
                }
              } else {
                const errorText = await paystackResponse.text();
                errorDescription = `Payment initialization server error (Status: ${paystackResponse.status}).`;
                console.error("Paystack initiation returned non-JSON response:", errorText.substring(0, 500));
              }
            } catch (e) {
              console.error("Error processing Paystack error response:", e);
              errorDescription = `Payment initialization failed. Could not process server response (Status: ${paystackResponse.status}).`;
            }
            toast({ title: 'Payment Initialization Failed', description: errorDescription, variant: 'destructive' });
            setIsSubmitting(false);
            return; // Stop execution
          }
        } catch (paymentError) {
          console.error('Paystack initiation network/client error:', paymentError);
          toast({ title: 'Payment Error', description: 'An unexpected error occurred while initiating payment. Please check your connection and try again.', variant: 'destructive' });
          setIsSubmitting(false);
          return; // Stop execution
        }

      } else {
        // REGISTRATION FAILED
        let errorDescription = 'An unknown error occurred during registration.';
        try {
          const contentType = registrationResponse.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const errorData = await registrationResponse.json();
            if (errorData && errorData.message) {
              errorDescription = errorData.message;
              console.error('Registration failed (parsed JSON):', errorData);
            } else if (errorData && Object.keys(errorData).length === 0 && errorData.constructor === Object) {
              errorDescription = 'Registration failed: The server returned an empty error response. Please check server logs.';
              console.error('Registration failed: Server returned an empty JSON object.', JSON.stringify(errorData));
            } else {
              errorDescription = 'Registration failed: The server sent an unexpected error format. Please check server logs.';
              console.error('Registration failed: Server returned non-standard JSON error.', JSON.stringify(errorData));
            }
          } else {
            const errorText = await registrationResponse.text();
            errorDescription = `Registration failed. Server returned a non-JSON response (Status: ${registrationResponse.status}).`;
            console.error('Registration server returned non-JSON response (snippet):', errorText.substring(0, 500));
          }
        } catch (e) {
          console.error('Error processing registration failure response:', e);
          errorDescription = `Registration failed, and there was an issue processing the error message from the server (Status: ${registrationResponse.status}).`;
        }
        
        toast({ title: 'Registration Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return; // Stop execution
      }
    } catch (error) {
      console.error('Registration submission error:', error);
      toast({ title: 'Registration Failed', description: 'An unexpected error occurred. Please try again.', variant: 'destructive' });
      setIsSubmitting(false);
      return; // Stop execution
    }
    // It's good practice to ensure isSubmitting is reset if all operations complete successfully
    // but in this flow, successful Paystack initiation redirects, so this might not be strictly necessary.
    // However, if redirect fails for some reason *after* Paystack URL is obtained but before redirect happens:
    setIsSubmitting(false);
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
                {isSubmitting ? 'Processing...' : `Enroll & Pay ${COURSE_AMOUNT_NGN} NGN`}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
