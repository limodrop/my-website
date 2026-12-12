import { LIMODROP_URLS } from "@/lib/config/limodrop"

export async function GET() {
  return Response.json({
    bookingUrl: LIMODROP_URLS.BOOKING_URL,
    instructions: "Use our secure booking portal to schedule your ride."
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  // Simulate booking request acceptance
  return Response.json({
    status: "received",
    message: "Your booking request has been submitted.",
    data: body
  })
}
