import { LIMODROP_URLS } from "@/lib/config/limodrop"

export async function getBookingUrl() {
  return {
    url: LIMODROP_URLS.BOOKING_URL,
    phone: "(503) 555-0100",
    email: "reservations@oregontowncar.com"
  }
}
