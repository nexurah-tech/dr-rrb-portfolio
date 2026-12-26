import { NextResponse } from "next/server";

export const AI_CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Mcp-Session-Id",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

export function corsOptionsResponse() {
  return new NextResponse(null, { status: 204, headers: AI_CORS_HEADERS });
}

export function jsonWithCors(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: AI_CORS_HEADERS });
}
