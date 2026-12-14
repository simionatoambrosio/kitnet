import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Optional on-demand revalidation endpoint:
 * GET /api/revalidate?secret=YOUR_REVALIDATE_SECRET
 * Forces immediate refresh of the Airbnb listing titles, ratings & cover images.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const expected = process.env.REVALIDATE_SECRET;

  if (expected && secret !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidatePath("/");
  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
