import { NextResponse } from "next/server";
import { queryCounties } from "../../../lib/counties";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const results = queryCounties({
    name: searchParams.get("name"),
  });

  return NextResponse.json(results);
}
