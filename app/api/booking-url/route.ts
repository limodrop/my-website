import { LIMODROP_URLS } from "@/lib/config/limodrop"

export async function GET() {
  return Response.json({
    bookingUrl: LIMODROP_URLS.BOOKING_URL
  })
}
