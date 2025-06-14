import { NextRequest, NextResponse } from 'next/server';
import Paystack from '@paystack/paystack-sdk';

const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY;

if (!paystackSecretKey) {
  console.error('PAYSTACK_SECRET_KEY is not set in environment variables');
  // Depending on your needs, you might want to throw an error here
  // or handle this case gracefully in your application.
}

const paystack = new Paystack(paystackSecretKey as string);

export async function POST(request: NextRequest) {
  if (!paystackSecretKey) {
    return NextResponse.json({ message: 'Paystack secret key not configured' }, { status: 500 });
  }

  try {
    const { reference } = await request.json();

    if (!reference) {
      return NextResponse.json({ message: 'Transaction reference is required' }, { status: 400 });
    }

    const response = await paystack.transaction.verify({ reference });

    if (response.status) {
      // Payment verification successful
      // You might want to update your database based on the verification status and data
      return NextResponse.json({
        status: 'success',
        message: 'Payment verified successfully',
        data: response.data,
      });
    } else {
      // Payment verification failed
      return NextResponse.json({
        status: 'failed',
        message: response.message || 'Payment verification failed',
      }, { status: 400 });
    }

  } catch (error: any) {
    console.error('Error verifying Paystack payment:', error);
    return NextResponse.json({ message: 'Internal server error', error: error.message }, { status: 500 });
  }
}