import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  // TODO: use lib/gemini to generate interview questions from resume + job description
  return NextResponse.json({ questions: [] }, { status: 200 });
}
