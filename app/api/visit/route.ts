import { NextResponse } from "next/server";

// In-memory counter fallback when Supabase env vars are not configured.
// For persistent production counts, connect SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY.
let memoryTotal = 1;
let memoryToday = 1;
let lastDay = new Date().toISOString().slice(0, 10);

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== lastDay) {
    memoryToday = 0;
    lastDay = today;
  }
  return NextResponse.json({
    total: memoryTotal,
    today: memoryToday,
    source: "local",
  });
}

export async function POST() {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== lastDay) {
    memoryToday = 0;
    lastDay = today;
  }
  memoryTotal += 1;
  memoryToday += 1;

  return NextResponse.json({
    total: memoryTotal,
    today: memoryToday,
    source: "local",
  });
}
