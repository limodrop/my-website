"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import { Button } from "@/app/ui/buttons/Button";
import { Icons } from "./Icons";
import { LIMODROP_URLS } from "@/lib/config/limodrop";

interface NavigationProps {
  locale: string;
  dict: any;
}

export default function Navigation({ locale, dict }: NavigationProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === `/${locale}`;

  const navItems = [
    { href: "", label: dict.nav.home },
    { href: "services", label: dict.nav.services },
    { href: "fleet", label: dict.nav.fleet },
    { href: "faq", label: dict.nav.faqShort },
    { href: "contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`
        sticky top-0 z-50 w-full py-3 header-animate
        ${scrolled ? "header-scrolled shadow-md" : "shadow-sm"}
      `}
    >
      <div className="flex items-center justify-between">
        {/* LOGO */}
        <Link
          href={`/${locale}`}
          className="text-xl font-bold text-[var(--primary)] hover:opacity-80 transition"
        >
          Oregon Town Car
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}/${item.href}`}
            className="text-sm font-medium text-[#101F30] transition hover:text-[#20558A] focus:outline-none focus:ring-2 focus:ring-[#20558A] focus:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
          <Button
            variant="primary"
            as="a"
            href={LIMODROP_URLS.BOOKING_URL}
            className="!rounded-md !bg-[#101F30] !px-4 !py-2 text-sm !font-semibold !text-white hover:!bg-[#20558A]"
          >
            Book Now
          </Button>
          <Button
            variant="ghost"
            as="a"
            href={LIMODROP_URLS.CUSTOMER_LOGIN_URL}
            className="!rounded-md !border !border-[#20558A] !px-4 !py-2 text-sm !font-semibold !text-[#20558A] hover:!bg-[#F7F6F2]"
          >
            Client Login
          </Button>
          <LanguageSwitcher currentLocale={locale} />
        </div>

        {/* MOBILE MENU */}
        <MobileMenu locale={locale} dict={dict} />
      </div>
    </nav>
  );
}
