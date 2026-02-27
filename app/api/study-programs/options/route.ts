import { NextRequest, NextResponse } from "next/server";
import { API_ENDPOINTS } from "@api/api";

const STUDY_PROGRAM_OPTIONS_LIMIT = "100";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    const acceptLanguage = request.headers.get("accept-language");
    const { searchParams } = new URL(request.url);

    const optionsUrl = new URL(API_ENDPOINTS.STUDY_PROGRAMS.OPTIONS);
    optionsUrl.searchParams.set("limit", STUDY_PROGRAM_OPTIONS_LIMIT);

    const search = searchParams.get("search") || "";
    const facultyId = searchParams.get("facultyId") || "";
    if (search) optionsUrl.searchParams.set("search", search);
    if (facultyId) optionsUrl.searchParams.set("facultyId", facultyId);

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
