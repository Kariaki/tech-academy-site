
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

export default function CheckoutProcessor() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'processing' | 'success' | 'failed'>('processing');
  const [message, setMessage] = useState('Verifying your payment, please wait...');
  const [paymentReference, setPaymentReference] = useState<string | null>(null);

  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [registeredUserName, setRegisteredUserName] = useState('');
  const [registeredCourseName, setRegisteredCourseName] = useState('');

  useEffect(() => {
    const ref = searchParams.get('reference') || searchParams.get('trxref');
    setPaymentReference(ref);

    if (!ref) {
      setStatus('failed');
      setMessage('Payment reference not found. Your transaction may not have been completed.');
       toast({
        title: 'Payment Error',
        description: 'No payment reference found in the URL.',
        variant: 'destructive',
      });
      return;
    }

    const verifyAndRegister = async () => {
      try {
        const verifyRes = await fetch('/api/paystack/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reference: ref }),
        });
        
        const verifyData = await verifyRes.json();

        if (!verifyRes.ok || verifyData.status !== 'success') {
          throw new Error(verifyData.message || 'Payment verification failed. Please contact support.');
        }

        setMessage('Payment successful! Finalizing your registration...');
        
        const storedData = localStorage.getItem('pendingRegistration');
        if (!storedData) {
          throw new Error('Could not find your registration data. Please contact support with your payment reference.');
        }
        
        const registrationData = {
          ...JSON.parse(storedData),
          paystackReference: ref, // Add the payment reference to the registration data
        };
        
        const registerRes = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(registrationData),
        });
        
        const registerData = await registerRes.json();

        const courseName = localStorage.getItem('courseDisplayName') || 'your course';

        if (!registerRes.ok) {
           if (registerRes.status === 409) {
             setRegisteredUserName(registrationData.firstName);
             setRegisteredCourseName(courseName);
             setStatus('success'); // Hide processing card
             setShowSuccessDialog(true);
           } else {
            throw new Error(registerData.message || 'Registration failed after payment. Please contact support.');
           }
        } else {
            setRegisteredUserName(registerData.user.firstName);
            setRegisteredCourseName(courseName);
            setStatus('success'); // Hide processing card
            setShowSuccessDialog(true);
        }

        localStorage.removeItem('pendingRegistration');
        localStorage.removeItem('courseDisplayName');
        
      } catch (error: any) {
         setStatus('failed');
         setMessage(`${error.message}.`);
         toast({ title: 'Registration Failed After Payment', description: `Please contact support with your payment reference: ${ref}`, variant: 'destructive', duration: 10000 });
      }
    };

    verifyAndRegister();
  }, [searchParams, router, toast]);

  const handleDialogConfirm = () => {
    setShowSuccessDialog(false);
    router.push('/courses');
  };

  const statusIcons = {
    processing: <Loader2 className="h-8 w-8 animate-spin text-blue-500" />,
    success: <CheckCircle className="h-8 w-8 text-green-500" />,
    failed: <XCircle className="h-8 w-8 text-red-500" />,
  };

  const statusTitles = {
    processing: 'Processing Your Enrollment',
    success: 'Enrollment Complete!',
    failed: 'Enrollment Failed',
  };

  return (
    <>
      {status !== 'success' && (
        <Card className="max-w-lg mx-auto">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">{statusIcons[status]}</div>
            <CardTitle>{statusTitles[status]}</CardTitle>
            <CardDescription>
              {status === 'failed' ? 'There was an issue with your enrollment.' : 'Please do not close this window.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`p-4 rounded-md text-center text-sm ${
              status === 'failed' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200' :
              'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
            }`}>
              <p>{message}</p>
            </div>
            {status === 'failed' && (
              <div className="mt-6 text-center space-y-4">
                {paymentReference && (
                  <p className="text-xs text-muted-foreground">
                    Your payment reference is: <strong>{paymentReference}</strong>. Please save this for support inquiries.
                  </p>
                )}
                <Button asChild>
                  <Link href="/courses">Return to Courses</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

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
