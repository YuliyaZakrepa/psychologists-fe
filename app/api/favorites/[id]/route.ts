import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { serverApi } from "@/lib/api/serverApi";

type Params = { params: Promise<{ id: string }> };

async function forward(id: string, method: "post" | "delete") {
  const cookieStore = await cookies();

  try {
    const { data, status } = await serverApi.request({
      url: `/favorites/${id}`,
      method,
      headers: { Cookie: cookieStore.toString() },
    });

    if (status === 204) {
      return new NextResponse(null, { status: 204 });
    }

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

export async function POST(_req: Request, { params }: Params) {
  const { id } = await params;
  return forward(id, "post");
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  return forward(id, "delete");
}
