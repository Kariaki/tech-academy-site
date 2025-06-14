
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User'; // Assuming IUser might be used for type hints if User model doesn't export it.

// Placeholder function for sending email - replace with actual implementation
// async function sendConfirmationEmail({ to, firstName, courseName }: { to: string; firstName: string; courseName: string }) {
//   console.log(`Email sending STUB: To: ${to}, Name: ${firstName}, Course: ${courseName}`);
//   // Example with a service:
//   // const emailClient = new EmailService(process.env.EMAIL_API_KEY);
//   // await emailClient.send({
//   //   to,
//   //   subject: `Welcome to Academia - Enrollment in ${courseName}`,
//   //   html: `<p>Dear ${firstName},</p><p>Thank you for enrolling in ${courseName} at Academia!</p>`
//   // });
//   return Promise.resolve();
// }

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
      courseName, // This should be the category/unique identifier
    });

    console.log('POST /api/register: Attempting to save new user:', newUser);
    await newUser.save();
    console.log('POST /api/register: New user saved successfully:', newUser._id);

    // --- Placeholder for Email Sending ---
    // IMPORTANT: Implement actual email sending logic using an email service (e.g., SendGrid, Resend, Mailgun).
    // This is just a stub and will not send a real email.
    try {
      // await sendConfirmationEmail({
      //   to: newUser.email,
      //   firstName: newUser.firstName,
      //   courseName: newUser.courseName, // This is the category/id (e.g., "se-frontend")
      // });
      console.log(`POST /api/register: STUB: Confirmation email would be sent to ${newUser.email} for course ${newUser.courseName}.`);
    } catch (emailError: any) {
      console.error(`POST /api/register: STUB: Failed to "send" confirmation email to ${newUser.email}`, emailError.message);
      // Decide if email failure should block registration or just be logged.
      // For now, we log and continue.
    }
    // --- End of Placeholder for Email Sending ---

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

    if (error.code === 11000) { // MongoDB duplicate key error
        return NextResponse.json({ message: 'User with this email already exists. Please use a different email.', errorDetails: error.message }, { status: 409 });
    }
    
    if (error.name === 'ValidationError') { // Mongoose validation error
        let errors: { [key: string]: string } = {};
        for (let field in error.errors) {
            errors[field] = error.errors[field].message;
        }
        return NextResponse.json({ message: 'Validation failed', errors, errorDetails: error.message }, { status: 400 });
    }
    
    return NextResponse.json({ message: 'Internal Server Error. Please try again later.', errorDetails: error.message || 'An unknown error occurred' }, { status: 500 });
  }
}
