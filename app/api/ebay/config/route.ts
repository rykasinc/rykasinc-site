import { NextResponse } from "next/server";
import { getSafeConfigStatus } from "@/lib/env";

export async function GET() {
  return NextResponse.json(getSafeConfigStatus());
}
