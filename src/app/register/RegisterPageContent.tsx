
'use client';

import * as React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { RegistrationFormData, registrationSchema } from '@/schemas/registrationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';

const COURSE_PRICE_NGN = 30_000;

export default function RegisterPageContent() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseNameDisplayParam = searchParams.get('courseNameDisplay');
  const courseNameToRegisterParam = searchParams.get('courseNameToRegister');
  const isBootcampParam = searchParams.get('isBootcamp');
  
  const isBootcamp = isBootcampParam === 'true';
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
  const [showSuccessDialog, setShowSuccessDialog] = React.useState(false);
  const [registeredUserName, setRegisteredUserName] = React.useState('');
  const [registeredCourseName, setRegisteredCourseName] = React.useState('');

  const handleFreeRegistration = async (data: RegistrationFormData) => {
    try {
      const registrationResponse = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, courseName: courseNameForAPI, isBootcamp: true }),
      });

      const registrationData = await registrationResponse.json();

      if (!registrationResponse.ok) {
        throw new Error(registrationData.message || 'An unknown error occurred.');
      }
      
      setRegisteredUserName(registrationData.user?.firstName || data.firstName);
      setRegisteredCourseName(courseDisplayName);
      setShowSuccessDialog(true);
      
    } catch (error: any) {
      toast({ title: 'Registration Failed', description: error.message, variant: 'destructive' });
    }
  };

  const handlePaidRegistration = async (data: RegistrationFormData) => {
    try {
      localStorage.setItem('pendingRegistration', JSON.stringify({ ...data, courseName: courseNameForAPI, isBootcamp: false }));
      localStorage.setItem('courseDisplayName', courseDisplayName);
      
      const paymentResponse = await fetch('/api/paystack/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          courseName: courseDisplayName,
        }),
      });
      
      const paymentData = await paymentResponse.json();
      
      if (!paymentResponse.ok || !paymentData.authorization_url) {
        throw new Error(paymentData.message || 'Failed to initiate payment.');
      }
      
      window.location.href = paymentData.authorization_url;

    } catch (error: any) {
      toast({ title: 'Payment Error', description: error.message, variant: 'destructive' });
    }
  };

  async function onSubmit(data: RegistrationFormData) {
    setIsSubmitting(true);
    try {
      if (isBootcamp) {
        await handleFreeRegistration(data);
      } else {
        await handlePaidRegistration(data);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDialogConfirm = () => {
    setShowSuccessDialog(false);
    router.push('/courses');
  };

  return (
    <>
      <div className="container mx-auto flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              {isBootcamp ? 'Enroll for Bootcamp' : 'Register for a Course'}
            </CardTitle>
            <CardDescription>
              {isBootcamp ? (
                <>You're enrolling for the <strong>{courseDisplayName}</strong>. Complete the form below.</>
              ) : courseNameDisplayParam ? (
                <>You're registering for: <strong>{courseDisplayName}</strong>. Complete the form below.</>
              ) : (
                "Complete the form below to register."
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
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
                          <Input placeholder="Doe" {...field} />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john.doe@example.com" {...field} />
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
                      <FormLabel>Phone Number <span className="text-muted-foreground">(Optional)</span></FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Your phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isBootcamp ? 'Register for Free' : `Proceed to Payment (NGN ${COURSE_PRICE_NGN.toLocaleString()})`}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Registration Successful!</AlertDialogTitle>
            <AlertDialogDescription>
              Welcome, {registeredUserName}! You've successfully registered for {registeredCourseName}. 
              You will receive a confirmation email shortly with instructions on how to proceed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogAction onClick={handleDialogConfirm}>
            Return to Courses
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
