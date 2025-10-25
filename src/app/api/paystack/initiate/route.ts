
import { NextRequest, NextResponse } from 'next/server';
import Paystack from '@paystack/paystack-sdk';

const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY;
const COURSE_FEE_NGN = 30000;

export async function POST(req: NextRequest) {
  try {
    if (!paystackSecretKey) {
      console.error('PAYSTACK_SECRET_KEY is not set in environment variables. Payment initiation cannot proceed.');
      return NextResponse.json({ message: 'Paystack secret key is not configured. Please contact support.' }, { status: 500 });
    }

    // Dynamically determine the origin from the request headers
    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002';

    const paystack = new Paystack(paystackSecretKey);

    const { email, courseName } = await req.json();

    if (!email || !courseName) {
      return NextResponse.json({ message: 'Missing required payment details: email or courseName' }, { status: 400 });
    }
    
    const amountInKobo = COURSE_FEE_NGN * 100;

    const transactionDetails = {
      amount: amountInKobo,
      email: email,
      metadata: {
        course_name: courseName,
      },
      callback_url: `${origin}/checkout`,
    };

    const response = await paystack.transaction.initialize(transactionDetails);

    if (response.status && response.data && response.data.authorization_url) {
      return NextResponse.json({ 
        authorization_url: response.data.authorization_url,
      });
    } else {
      console.error('Paystack initialization failed:', response.message, response.data);
      return NextResponse.json({ message: response.message || 'Failed to initialize payment with Paystack. Please try again.' }, { status: 400 });
    }

  } catch (error: any) {
    console.error('Error initializing payment with Paystack:', error);
    let errorMessage = 'Internal server error during payment initiation.';
    if (error.message) {
        errorMessage = `Payment initiation failed: ${error.message}`;
    }
    if (error.response && error.response.data && error.response.data.message) {
        errorMessage = `Paystack error: ${error.response.data.message}`;
    }
    return NextResponse.json({ message: errorMessage, details: error.toString() }, { status: 500 });
  }
}
