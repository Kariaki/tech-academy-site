import { NextRequest, NextResponse } from 'next/server';
import { Paystack } from '@paystack/paystack-sdk';

// Ensure your Paystack Secret Key is stored in your environment variables
const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY;

if (!paystackSecretKey) {
  console.error('PAYSTACK_SECRET_KEY is not set in environment variables');
  // In a production app, you might want to handle this more gracefully than throwing
  // an error on startup, perhaps returning an error on relevant API calls.
  // For now, we'll let it be a runtime error if the key is missing.
}

const paystack = new Paystack(paystackSecretKey || '');

export async function POST(req: NextRequest) {
  try {
    if (!paystackSecretKey) {
        return NextResponse.json({ message: 'Paystack secret key is not configured.' }, { status: 500 });
    }

    const { amount, email, courseName } = await req.json();

    // Basic validation
    if (!amount || !email || !courseName) {
      return NextResponse.json({ message: 'Missing required payment details: amount, email, or courseName' }, { status: 400 });
    }

    // Paystack amount is in kobo (for NGN). Convert from currency unit to kobo.
    // Assuming amount is in NGN and is a number representing the value in Naira.
    const amountInKobo = amount * 100;

    const transactionDetails = {
      amount: amountInKobo,
      email: email,
      metadata: {
        course_name: courseName,
        // Add any other relevant metadata here
      },
      // You can add callback_url here if you are using redirects instead of popup
      // callback_url: 'YOUR_VERIFICATION_URL',
    };

    const response = await paystack.transaction.initialize(transactionDetails);

    if (response.status) {
      return NextResponse.json({ authorizationUrl: response.data.authorization_url });
    } else {
      console.error('Paystack initialization failed:', response.message);
      return NextResponse.json({ message: response.message || 'Failed to initialize payment with Paystack.' }, { status: 400 });
    }

  } catch (error) {
    console.error('Error initializing payment:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}