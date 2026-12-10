import { NextResponse } from "next/server";

export function success<T>(data: T, message = "Request successful.", status = 200) {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function failure(message: string, status = 400) {
  return NextResponse.json({ success: false, message, data: null }, { status });
}
