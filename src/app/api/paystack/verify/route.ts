
import { NextRequest, NextResponse } from 'next/server';
import Paystack from '@paystack/paystack-sdk';

const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY;

export async function POST(request: NextRequest) {
  if (!paystackSecretKey) {
    console.error('PAYSTACK_SECRET_KEY is not set in environment variables');
    return NextResponse.json({ message: 'Paystack secret key not configured. Please contact support.' }, { status: 500 });
  }

  try {
    const { reference } = await request.json();

    if (!reference) {
      return NextResponse.json({ message: 'Transaction reference is required' }, { status: 400 });
    }

    // Instantiate Paystack SDK inside the handler
    const paystack = new Paystack(paystackSecretKey);

    const response = await paystack.transaction.verify({ reference });
    
    // Check both the API call status and the transaction status
    if (response.status && response.data?.status === 'success') {
      return NextResponse.json({
        status: 'success',
        message: 'Payment verified successfully',
        data: response.data,
      });
    } else {
      return NextResponse.json({
        status: 'failed',
        message: response.message || 'Payment verification failed',
        data: response.data,
      }, { status: 400 });
    }

  } catch (error: any) {
    console.error('Error verifying Paystack payment:', error);
    return NextResponse.json({ message: 'Internal server error during payment verification.', error: error.message }, { status: 500 });
  }
}
