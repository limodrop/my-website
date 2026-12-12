import { NavigationContext, NavigationLayout } from "./types"
import { makeId, now } from "./utils"
import { LIMODROP_URLS } from "@/lib/config/limodrop"

export function navigationEngine(ctx: NavigationContext): NavigationLayout {
  const top = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Cities", href: "/cities" },
    { label: "Fleet", href: "/fleet" }
  ]

  const bottom = [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Book Now", href: LIMODROP_URLS.BOOKING_URL }
  ]

  return {
    id: makeId("nav"),
    context: ctx,
    top,
    bottom,
    generatedAt: now(),
    source: "rule"
  }
}
