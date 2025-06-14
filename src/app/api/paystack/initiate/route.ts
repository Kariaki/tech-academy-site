
import { NextRequest, NextResponse } from 'next/server';
import { Paystack } from '@paystack/paystack-sdk';

// Ensure your Paystack Secret Key is stored in your environment variables
const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY;

export async function POST(req: NextRequest) {
  try {
    if (!paystackSecretKey) {
      console.error('PAYSTACK_SECRET_KEY is not set in environment variables. Payment initiation cannot proceed.');
      return NextResponse.json({ message: 'Paystack secret key is not configured. Please contact support.' }, { status: 500 });
    }

    // Initialize Paystack SDK here, now that we've confirmed the key exists.
    const paystack = new Paystack(paystackSecretKey);

    const { amount, email, courseName } = await req.json();

    // Basic validation
    if (!amount || !email || !courseName) {
      return NextResponse.json({ message: 'Missing required payment details: amount, email, or courseName' }, { status: 400 });
    }
    if (typeof amount !== 'number' || amount <= 0) {
        return NextResponse.json({ message: 'Invalid amount provided.' }, { status: 400 });
    }


    // Paystack amount is in kobo (for NGN). Convert from currency unit to kobo.
    // Assuming amount is in NGN and is a number representing the value in Naira.
    const amountInKobo = Math.round(amount * 100); // Ensure it's an integer

    const transactionDetails = {
      amount: amountInKobo,
      email: email,
      metadata: {
        course_name: courseName,
        // Add any other relevant metadata here
      },
      // You can add callback_url here if you are using redirects instead of popup
      // callback_url: 'YOUR_VERIFICATION_URL_HERE/payment-status',
    };

    const response = await paystack.transaction.initialize(transactionDetails);

    if (response.status && response.data && response.data.authorization_url) {
      return NextResponse.json({ authorizationUrl: response.data.authorization_url });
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
        // If Paystack SDK throws an error with a response object
        errorMessage = `Paystack error: ${error.response.data.message}`;
    }
    return NextResponse.json({ message: errorMessage, details: error.toString() }, { status: 500 });
  }
}
