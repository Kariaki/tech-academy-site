import { NextResponse } from 'next/server';
import connect from '@/lib/mongodb'; // Adjust the import path if necessary
import User from '@/models/User'; // Adjust the import path if necessary

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Basic validation (replace with your actual validation logic)
    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // **Important:** You need to implement secure password verification here.
    // This is a placeholder and should be replaced with logic to compare hashed passwords.
    if (user.password === password) { // **Replace with secure password comparison using bcrypt or similar**
      return NextResponse.json({ message: 'Login successful' });
    } else {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}