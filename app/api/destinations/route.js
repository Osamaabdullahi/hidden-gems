import { NextResponse } from "next/server";
import { queryDestinations } from "../../../lib/destinations";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const results = queryDestinations({
    category: searchParams.get("category"),
    county: searchParams.get("county"),
    region: searchParams.get("region"),
    name: searchParams.get("name"),
  });

  return NextResponse.json(results);
}
