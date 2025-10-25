
'use server';

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { sendEmail } from '@/lib/emailservice';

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
    const { firstName, lastName, email, phoneNumber, courseName, isBootcamp, paystackReference } = body;

    if (isBootcamp) {
      if (!firstName || !lastName || !email || !courseName) {
        console.warn('POST /api/register: Missing required fields for bootcamp registration.');
        return NextResponse.json({ message: 'Missing required fields: firstName, lastName, email, and courseName are required.' }, { status: 400 });
      }
    } else {
      if (!firstName || !lastName || !email || !courseName || !paystackReference) {
        console.warn('POST /api/register: Missing required fields for paid course registration.');
        return NextResponse.json({ message: 'Missing required fields: firstName, lastName, email, courseName, and paystackReference are required.' }, { status: 400 });
      }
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
      category: isBootcamp ? 'bootcamp' : 'course',
      paystackReference: paystackReference,
    });

    console.log('POST /api/register: Attempting to save new user:', newUser);
    await newUser.save();
    console.log('POST /api/register: New user saved successfully:', newUser._id);

    // --- Send Confirmation Email ---
    try {
      console.log('attempting to send email -> ');
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002';
      
      let emailHtml;
      let emailSubject;
      const primaryColor = '#0458a1'; // Corresponds to hsl(217.3 100% 32.5%)

      if (isBootcamp) {
        emailSubject = `Welcome to the Baseten Africa Bootcamp!`;
        emailHtml = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333333; background-color: #F0F0F0; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; background-color: #FFFFFF;">
              <h1 style="font-size: 24px; color: #333333; text-align: center;">Welcome to the Baseten Africa Bootcamp, ${newUser.firstName}!</h1>
              <p>Thank you for registering for our <strong>Software Engineering Bootcamp</strong>.</p>
              <p>We're excited to have you on board for this intensive program. You are one step away from success in the tech industry.</p>
               <p>You can also join our Discord community to connect with other learners and mentors.</p>
              <div style="text-align: center; margin: 20px 0;">
                 <a href="https://discord.gg/csvu4GQf" style="background-color: ${primaryColor}; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 5px;">
                  Join Community
                </a>
              </div>
              <p>If you have any questions about the bootcamp, feel free to reply to this email or contact our support team.</p>
              <p>Best regards,<br/>The Baseten Africa Team</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="text-align: center; font-size: 12px; color: #777;">
                You received this email because you registered for a bootcamp on Baseten Africa.
              </p>
            </div>
          </div>
        `;
      } else {
        emailSubject = `Welcome to Baseten Africa! Enrollment Confirmation for ${newUser.courseName}`;
        emailHtml = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333333; background-color: #F0F0F0; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; background-color: #FFFFFF;">
              <h1 style="font-size: 24px; color: #333333; text-align: center;">Welcome to Baseten Africa, ${newUser.firstName}!</h1>
              <p>Thank you for registering for the course: <strong>${newUser.courseName}</strong>.</p>
              <p>We are thrilled to have you as part of our learning community. You now have access to our learning community where you can interract with other students and mentors.</p>
              <div style="text-align: center; margin: 20px 0;">
                <a href="https://discord.gg/Maky94d7" style="background-color: ${primaryColor}; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 5px;">
                  Join Community
                </a>
              </div>
              <p>If you have any questions, feel free to reply to this email or contact our support team.</p>
              <p>Best regards,<br/>The Baseten Africa Team</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="text-align: center; font-size: 12px; color: #777;">
                You received this email because you registered an account on Baseten Africa.
              </p>
            </div>
          </div>
        `;
      }

      const emailResult = await sendEmail({
        to: newUser.email,
        from: 'Baseten Africa <hello@baseten.africa>',
        subject: emailSubject,
        html: emailHtml,
      });

      if (emailResult.success) {
        console.log(`POST /api/register: Confirmation email sent successfully to ${newUser.email}.`);
      } else {
        console.warn(`POST /api/register: Failed to send confirmation email to ${newUser.email}. Reason: ${emailResult.message}`, emailResult.error);
      }
    } catch (emailError: any) {
      console.error(`POST /api/register: Exception while trying to send confirmation email to ${newUser.email}`, emailError);
    }
    // --- End of Email Sending ---

    const userResponse = {
      id: newUser._id.toString(),
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
      courseName: newUser.courseName,
      category: newUser.category,
      paystackReference: newUser.paystackReference,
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
