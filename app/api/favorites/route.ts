import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { serverApi } from "@/lib/api/serverApi";

export async function GET(req: NextRequest) {
  const cookieStore = await cookies();

  try {
    const { data, status } = await serverApi.get("/favorites", {
      params: Object.fromEntries(req.nextUrl.searchParams),
      headers: { Cookie: cookieStore.toString() },
    });

    return NextResponse.json(data, { status });
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Request failed" },
        { status: error.response?.status ?? 500 }
      );
    }

    return NextResponse.json({ message: "Internal error" }, { status: 500 });
  }
}
