import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { serverApi } from "@/lib/api/serverApi";

export async function GET() {
  const cookieStore = await cookies();

  try {
    const { data, status } = await serverApi.get("/favorites/ids", {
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
