import { NextResponse } from "next/server";

export async function GET() {
  // Mock response simulating a status check from the DOMRAX backend
  return NextResponse.json({
    launchStatus: "Launching in the Future",
    eyebrow: "Est. 2025 · Future Technology",
    welcome: "Welcome to the Future",
    tagline: "Crafting the Future, Bit by Bit.",
    companyNote: "A next-generation technology company currently being built.",
  });
}
