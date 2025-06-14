
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User'; // Assuming IUser might be used for type hints if User model doesn't export it.

export async function POST(request: Request) {
  try {
    await connectDB();

    const { firstName, lastName, email, phoneNumber, courseName } = await request.json();

    if (!firstName || !lastName || !email || !courseName) {
      return NextResponse.json({ message: 'Missing required fields: firstName, lastName, email, and courseName are required.' }, { status: 400 });
    }

    // Validate email format (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return NextResponse.json({ message: 'Invalid email format.' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User with this email already exists.' }, { status: 409 }); // 409 Conflict
    }

    const newUser = new User({
      firstName,
      lastName,
      email,
      phoneNumber: phoneNumber || '', // Store empty string if not provided, or handle as per schema
      courseName,
      // Note: Password hashing and storage should be implemented for a real application
    });

    await newUser.save();

    // Return relevant user data, excluding sensitive info (like a password if it were here)
    const userResponse = {
      id: newUser._id.toString(), // Convert ObjectId to string
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
      courseName: newUser.courseName,
    };

    return NextResponse.json({ message: 'User registered successfully', user: userResponse }, { status: 201 });

  } catch (error: any) {
    console.error('Error during registration:', error);

    // Handle MongoDB duplicate key error (for email)
    if (error.code === 11000) { 
        return NextResponse.json({ message: 'User with this email already exists. Please use a different email.', error: error.message }, { status: 409 });
    }
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
        // Collect validation error messages
        let errors: { [key: string]: string } = {};
        for (let field in error.errors) {
            errors[field] = error.errors[field].message;
        }
        return NextResponse.json({ message: 'Validation failed', errors }, { status: 400 });
    }
    
    // General error
    return NextResponse.json({ message: 'Internal Server Error. Please try again later.', error: error.message || 'An unknown error occurred' }, { status: 500 });
  }
}
