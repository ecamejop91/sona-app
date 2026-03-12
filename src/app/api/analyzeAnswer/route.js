import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  // TODO: use lib/gemini to analyze a candidate's answer
  return NextResponse.json({ analysis: null }, { status: 200 });
}
