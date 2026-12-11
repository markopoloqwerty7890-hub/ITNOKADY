"use client";

import Link from "next/link";
import Logo from "../assets/logo.png";
import { getAssetSrc } from "../lib/asset-src";

import { usePathname } from "next/navigation";

const DEFAULT_NAV_LINKS = [
  { name: "Главная", href: "/" },
  { name: "Курсы", href: "/courses" },
  { name: "О нас", href: "/about" },
  { name: "Для детей", href: "/kids" },
  { name: "Для взрослых", href: "/adults" },
];

export default function Navbar({
  logoSrc = Logo,
  brandName = "IT NOKADY",
  brandHref = "/",
  navLinks = DEFAULT_NAV_LINKS,
  contactText = "Контакты",
  contactHref = "/contacts",
  ctaText = "Записаться на курс",
  ctaHref = "/enroll",
  onCtaClick,
}) {
  const pathname = usePathname();
  const resolvedLogoSrc = getAssetSrc(logoSrc);

  const isCurrentPage = (href) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/home";
    }
    return href === pathname;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black shadow-md px-6 sm:px-8 lg:px-16 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href={brandHref} className="flex items-center gap-2.5">
          {resolvedLogoSrc && (
            <img
              src={resolvedLogoSrc}
              alt={`${brandName} Logo`}
              className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
            />
          )}
          <span className="truncate whitespace-nowrap text-[18px] font-bold leading-none tracking-tight sm:text-[28px]">
            {brandName}
          </span>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden shrink-0 items-center min-[1180px]:flex">
          <ul className="flex items-center gap-[23px]">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isCurrentPage(link.href) ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-[10px] border px-[9px] py-[9px] text-[16px] font-normal leading-[19px] transition-colors hover:text-[#D30B22] ${isCurrentPage(link.href) ? "border-[#D11725]" : "border-transparent"}`}
                >
                  {link.name}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Controls & CTA */}
        <div className="flex shrink-0 items-center gap-5">
          {contactText && (
            <Link
              href={contactHref}
              aria-current={isCurrentPage(contactHref) ? "page" : undefined}
              className={`hidden whitespace-nowrap rounded-[10px] border px-[9px] py-[9px] text-[16px] font-normal leading-[19px] transition-colors hover:text-[#D30B22] sm:inline-block ${isCurrentPage(contactHref) ? "border-[#D11725]" : "border-transparent"}`}
            >
              {contactText}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          )}

          <Link
            href={ctaHref}
            onClick={onCtaClick}
            className="inline-flex h-[49px] shrink-0 items-center justify-center rounded-[5px] border border-transparent bg-[#D30B22] px-2 py-[15px] text-[11px] font-normal leading-[19px] text-white transition-colors hover:bg-[#bd091e] sm:w-[172px] sm:px-2.5 sm:text-[16px]"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </header>
  );
}
