import { NextRequest, NextResponse } from "next/server";
import { API_ENDPOINTS } from "@api/api";

const USER_OPTIONS_LIMIT = "20";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    const acceptLanguage = request.headers.get("accept-language");
    const { searchParams } = new URL(request.url);

    const optionsUrl = new URL(API_ENDPOINTS.USERS.OPTIONS);
    optionsUrl.searchParams.set("limit", USER_OPTIONS_LIMIT);

    const search = searchParams.get("search") || "";
    if (search) optionsUrl.searchParams.set("search", search);

    const response = await fetch(optionsUrl.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader && { Authorization: authHeader }),
        ...(acceptLanguage && { "accept-language": acceptLanguage }),
      },
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: "Unable to connect to server" },
      { status: 500 },
    );
  }
}
