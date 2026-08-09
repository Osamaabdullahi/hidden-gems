import { NextResponse } from "next/server";
import { getDestinationById, getAllDestinations } from "../../../../lib/destinations";

export async function GET(request, { params }) {
  const { id } = await params;
  const destination = getDestinationById(id) || getAllDestinations()[0];

  if (!destination) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(destination);
}
