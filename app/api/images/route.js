import { NextResponse } from "next/server";
import { getImagesForPlace } from "../../../lib/destinations";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const place = searchParams.get("place");

  return NextResponse.json(getImagesForPlace(place));
}
