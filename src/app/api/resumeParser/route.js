import { NextResponse } from "next/server";

export async function POST(request) {
  // TODO: parse uploaded resume file and extract structured data
  return NextResponse.json({ resumeData: null }, { status: 200 });
}
