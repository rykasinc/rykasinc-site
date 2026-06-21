import { NextRequest, NextResponse } from "next/server";
import { generateMockDraft } from "@/lib/mock-analysis";
import type { AnalyzeRequest, AnalyzeResponse } from "@/lib/listing";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  let body: AnalyzeRequest;

  try {
    body = (await req.json()) as AnalyzeRequest;
  } catch {
    return NextResponse.json<AnalyzeResponse>({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.sku || !body.binCode) {
    return NextResponse.json<AnalyzeResponse>({ ok: false, error: "SKU and bin code are required." }, { status: 400 });
  }

  const draft = generateMockDraft(body);
  return NextResponse.json<AnalyzeResponse>({ ok: true, draft });
}
