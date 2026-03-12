import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  // TODO: use lib/gemini to generate the Interview Autopsy report
  return NextResponse.json({ report: null }, { status: 200 });
}
