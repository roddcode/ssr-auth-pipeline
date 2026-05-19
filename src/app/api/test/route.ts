import { decrypt } from "@/core/auth/session";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;

  if (!accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await decrypt(accessToken);

  if (!payload || payload.type === "refresh") {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  await new Promise((resolve) => setTimeout(resolve, 300));

  return NextResponse.json({ success: true, timestamp: Date.now() });
}
