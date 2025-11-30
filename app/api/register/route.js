import connectDB from "@/lib/mongoose";
import User from "@/models/User";
import bcrypt from 'bcryptjs';
import { NextResponse } from "next/server";

export async function POST(req) {

  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!email || !password || password.length < 5) {
      return NextResponse.json(
        { message: 'Invalid or weak password (min 5 characters)' },
        { status: 400 }
      );
    }
    await connectDB();

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const userDoc = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Return success response (strip password hash before returning)
    const userObject = userDoc.toObject();
    delete userObject.password;

    return NextResponse.json(userObject, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);

    // Handle duplicate key error (email already exists)
    if (error.code === 11000) {
      return NextResponse.json(
        { message: 'Email already exists. Please login or use a different email.' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { message: 'An internal error occurred during registration' },
      { status: 500 }
    );

  }
}
