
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

    const amountInKobo = Math.round(amount * 100); // Ensure it's an integer

    const transactionDetails = {
      amount: amountInKobo,
      email: email,
      metadata: {
        course_name: courseName,
        // Add any other relevant metadata here
      },
      // You can add callback_url here if you are using redirects, but for popup, it's handled client-side
    };

    const response = await paystack.transaction.initialize(transactionDetails);

    if (response.status && response.data && response.data.access_code && response.data.reference) {
      // Return access_code and reference for client-side SDK
      return NextResponse.json({ 
        accessCode: response.data.access_code,
        reference: response.data.reference,
        email: email, // Pass back email for consistency
        amountInKobo: amountInKobo, // Pass back amount in kobo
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
        // If Paystack SDK throws an error with a response object
        errorMessage = `Paystack error: ${error.response.data.message}`;
    }
    return NextResponse.json({ message: errorMessage, details: error.toString() }, { status: 500 });
  }
}
