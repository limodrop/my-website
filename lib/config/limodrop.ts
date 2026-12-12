export const LIMODROP_URLS = {
  BOOKING_URL: "https://app.limodropos.com/widgets/luxury-booking/oregontowncar",
  CUSTOMER_LOGIN_URL: "https://app.limodropos.com/customer/login/oregontowncar",
  DRIVER_LOGIN_URL: "https://app.limodropos.com/driver/login/oregontowncar",
  AFFILIATE_LOGIN_URL: "https://app.limodropos.com/affiliate/login/oregontowncar",
} as const;

export type LimoDropDestination = keyof typeof LIMODROP_URLS;
