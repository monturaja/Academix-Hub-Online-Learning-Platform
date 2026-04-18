import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";

export async function POST(req) {
  try {
    const { firstName, lastName, email, subject, message } = await req.json();

    if (!firstName || !lastName || !email || !subject || !message) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // Connect to database to save the message
    await dbConnect();
    await ContactMessage.create({
      firstName,
      lastName,
      email,
      subject,
      message,
    });

    return NextResponse.json({ message: "Message saved successfully" }, { status: 200 });

  } catch (error) {
    console.error("API Contact Error:", error);
    return NextResponse.json({ message: "Failed to save message", error: error.message }, { status: 500 });
  }
}
