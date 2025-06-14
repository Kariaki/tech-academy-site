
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

export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseNameDisplayParam = searchParams.get('courseNameDisplay');
  const courseNameToRegisterParam = searchParams.get('courseNameToRegister');
  
  const courseDisplayName = courseNameDisplayParam && courseNameDisplayParam.trim() !== '' ? courseNameDisplayParam.trim() : 'a course';
  const courseNameForAPI = courseNameToRegisterParam && courseNameToRegisterParam.trim() !== '' ? courseNameToRegisterParam.trim() : 'unknown-course';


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
    console.log('Submitting registration for course:', courseNameForAPI, 'Display Name:', courseDisplayName);

    try {
      // Step 1: Register User
      const registrationResponse = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, courseName: courseNameForAPI }),
      });

      if (!registrationResponse.ok) {
        let errorDescription = 'An unknown error occurred during registration.';
        try {
          const errorData = await registrationResponse.json();
          if (errorData && Object.keys(errorData).length > 0 && errorData.message) {
            errorDescription = errorData.message;
          } else if (errorData && Object.keys(errorData).length > 0) {
            errorDescription = JSON.stringify(errorData);
          } else {
             errorDescription = `Registration failed. Server returned status: ${registrationResponse.status}. Please try again.`;
          }
          console.error('Registration failed (parsed JSON or status):', errorData || registrationResponse.status);
        } catch (e) {
          const errorText = await registrationResponse.text();
          errorDescription = `Registration failed. Server error (Status: ${registrationResponse.status}). Response: ${errorText.substring(0,100)}.`;
          console.error('Registration server returned non-JSON response:', errorText.substring(0, 500));
        }
        toast({ title: 'Registration Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      
      const registrationData = await registrationResponse.json();
      toast({ title: 'Registration Successful!', description: `Welcome, ${registrationData.user?.firstName || data.firstName}! Your account for "${courseDisplayName}" has been created.`, variant: 'default' });
      
      // Payment section is commented out
      /*
      console.log('Registration successful, proceeding to Paystack initialization for email:', data.email);
      // Step 2: Initiate Paystack Payment
      const paystackResponse = await fetch('/api/paystack/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: COURSE_AMOUNT_NGN, // This should be dynamic or configured
          email: data.email,
          courseName: courseNameForAPI, 
        }),
      });

      if (!paystackResponse.ok) {
        let errorDescription = 'Payment initialization failed.';
        try {
          const errorData = await paystackResponse.json();
           if (errorData && Object.keys(errorData).length > 0 && errorData.message) {
            errorDescription = errorData.message;
          } else if (errorData && Object.keys(errorData).length > 0) {
            errorDescription = JSON.stringify(errorData);
          } else {
             errorDescription = `Payment initialization failed. Server returned status: ${paystackResponse.status}.`;
          }
          console.error('Paystack initialization failed (parsed JSON or status):', errorData || paystackResponse.status);
        } catch (e) {
           const errorText = await paystackResponse.text();
           errorDescription = `Payment initialization failed. Server error (Status: ${paystackResponse.status}). Response: ${errorText.substring(0,100)}.`;
          console.error('Paystack initialization server returned non-JSON response:', errorText.substring(0, 500));
        }
        toast({ title: 'Payment Initialization Failed', description: errorDescription, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      const paystackData = await paystackResponse.json();
      if (paystackData.authorization_url) {
        router.push(paystackData.authorization_url);
      } else {
        toast({ title: 'Payment Error', description: 'Could not get payment link. Please try again.', variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      */
      // Redirect to dashboard after successful registration (payment part is skipped)
      router.push('/dashboard/learner');
      // setIsSubmitting(false); // Set submitting to false before redirecting or after a small delay if preferred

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
            Register for "{courseDisplayName}" and start your learning journey.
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
                  <Input value={courseDisplayName} readOnly disabled className="bg-muted/50"/>
                </FormControl>
                <FormDescription>
                  You are registering for this course. The identifier sent to our system will be "{courseNameForAPI}".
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
