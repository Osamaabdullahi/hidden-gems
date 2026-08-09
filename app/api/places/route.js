import { NextResponse } from "next/server";
import { queryDestinations } from "../../../lib/destinations";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const results = queryDestinations({
    category: searchParams.get("category"),
  });

  return NextResponse.json(results);
}
