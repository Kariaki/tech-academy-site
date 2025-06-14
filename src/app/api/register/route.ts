
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { sendEmail } from '@/lib/emailService';

export async function POST(request: Request) {
  console.log('POST /api/register: Received request');

  if (!process.env.mongoDbConnectionString) {
    console.error('POST /api/register: MongoDB connection string is not defined in environment variables.');
    return NextResponse.json({ message: 'Server configuration error: Missing database connection string.' }, { status: 500 });
  }

  try {
    console.log('POST /api/register: Attempting to connect to DB...');
    await connectDB();
    console.log('POST /api/register: Successfully connected to DB.');

    const body = await request.json();
    console.log('POST /api/register: Parsed request body:', body);
    const { firstName, lastName, email, phoneNumber, courseName } = body;

    if (!firstName || !lastName || !email || !courseName) {
      console.warn('POST /api/register: Missing required fields.');
      return NextResponse.json({ message: 'Missing required fields: firstName, lastName, email, and courseName are required.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.warn('POST /api/register: Invalid email format.');
        return NextResponse.json({ message: 'Invalid email format.' }, { status: 400 });
    }

    console.log(`POST /api/register: Checking if user exists with email: ${email}`);
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log(`POST /api/register: User with email ${email} already exists.`);
      return NextResponse.json({ message: 'User with this email already exists.' }, { status: 409 }); // 409 Conflict
    }
    console.log(`POST /api/register: No existing user found for email: ${email}. Proceeding with registration.`);

    const newUser = new User({
      firstName,
      lastName,
      email,
      phoneNumber: phoneNumber || '',
      courseName,
    });

    console.log('POST /api/register: Attempting to save new user:', newUser);
    await newUser.save();
    console.log('POST /api/register: New user saved successfully:', newUser._id);

    // --- Send Confirmation Email ---
    // try {
    //   const emailHtml = await createRegistrationConfirmationEmailHtml(newUser.firstName, newUser.courseName); // courseName here is the category/id
    //   const emailResult = await sendEmail({
    //     to: newUser.email,
    //     subject: `Welcome to Academia! Enrollment Confirmation for ${newUser.courseName}`,
    //     html: emailHtml,
    //   });

    //   if (emailResult.success) {
    //     console.log(`POST /api/register: Confirmation email sent successfully to ${newUser.email}.`);
    //   } else {
    //     console.warn(`POST /api/register: Failed to send confirmation email to ${newUser.email}. Reason: ${emailResult.message}`, emailResult.error);
    //     // We don't block registration if email fails, but we log it.
    //   }
    // } catch (emailError: any) {
    //   console.error(`POST /api/register: Exception while trying to send confirmation email to ${newUser.email}`, emailError);
    // }
    // --- End of Email Sending ---

    const userResponse = {
      id: newUser._id.toString(),
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
      courseName: newUser.courseName,
    };

    return NextResponse.json({ message: 'User registered successfully', user: userResponse }, { status: 201 });

  } catch (error: any) {
    console.error('POST /api/register: Error during registration process:', error);
    console.error('POST /api/register: Error name:', error.name);
    console.error('POST /api/register: Error code:', error.code);
    console.error('POST /api/register: Error message:', error.message);
    console.error('POST /api/register: Error stack:', error.stack);

    if (error.code === 11000) { 
        return NextResponse.json({ message: 'User with this email already exists. Please use a different email.', errorDetails: error.message }, { status: 409 });
    }
    
    if (error.name === 'ValidationError') { 
        let errors: { [key: string]: string } = {};
        for (let field in error.errors) {
            errors[field] = error.errors[field].message;
        }
        return NextResponse.json({ message: 'Validation failed', errors, errorDetails: error.message }, { status: 400 });
    }
    
    return NextResponse.json({ message: 'Internal Server Error. Please try again later.', errorDetails: error.message || 'An unknown error occurred' }, { status: 500 });
  }
}
