import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // In a real application, you would fetch data from a database here.
  // For this example, we'll return a mock array of students.
  const students = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com' },
  ];

  return NextResponse.json(students);
}