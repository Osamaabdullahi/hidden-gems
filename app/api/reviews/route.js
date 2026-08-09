import { NextResponse } from "next/server";

const NAMES = [
  "Amina Wanjiru",
  "James Otieno",
  "Grace Njeri",
  "David Kimani",
  "Faith Achieng",
  "Peter Mwangi",
  "Lucy Wambui",
  "Brian Kiptoo",
];

const COMMENTS = [
  "Loved every minute of it — well worth the visit!",
  "Great experience, would definitely recommend to friends.",
  "A bit crowded but still enjoyable overall.",
  "Beautiful scenery and friendly staff.",
  "One of the best spots we visited on our trip.",
  "Good value for money, will come back again.",
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const destination = searchParams.get("destination") || "this place";
  const seed = destination.length;

  const reviews = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    full_name: NAMES[(seed + i) % NAMES.length],
    comment: COMMENTS[(seed + i * 3) % COMMENTS.length],
    rating: ((seed + i) % 5) + 1,
    date: new Date(Date.now() - i * 1000 * 60 * 60 * 24 * 7).toISOString(),
  }));

  return NextResponse.json(reviews);
}
