"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "../assets/logo.png";
import { getAssetSrc } from "../lib/asset-src";

import { usePathname } from "next/navigation";

const DESKTOP_NAV_MIN_WIDTH_PX = 1180;
const MOBILE_MENU_ID = "mobile-navigation";

const DEFAULT_NAV_LINKS = [
  { name: "Главная", href: "/" },
  { name: "Курсы", href: "/courses" },
  { name: "О нас", href: "/about" },
  { name: "Для детей", href: "/kids" },
  { name: "Для взрослых", href: "/adults" },
];

function getNavLinkClassName(isActive) {
  const borderClassName = isActive ? "border-[#D11725]" : "border-transparent";
  return `block whitespace-nowrap rounded-[10px] border px-[9px] py-[9px] text-[16px] font-normal leading-[19px] transition-colors hover:text-[#D30B22] ${borderClassName}`;
}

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isCurrentPage = (href) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/home";
    }
    return href === pathname || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((isOpen) => !isOpen);
  };

  const handleMenuLinkClick = () => {
    window.setTimeout(closeMenu, 0);
  };

  const handleMobileCtaClick = (event) => {
    if (onCtaClick) {
      onCtaClick(event);
    }
    handleMenuLinkClick();
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_NAV_MIN_WIDTH_PX) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black shadow-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-16">
        <Link href={brandHref} className="flex items-center gap-2.5" onClick={handleMenuLinkClick}>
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

        <nav className="hidden shrink-0 items-center min-[1180px]:flex" aria-label="Основная навигация">
          <ul className="flex items-center gap-[23px]">
            {navLinks.map((link) => {
              const isActive = isCurrentPage(link.href);
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={getNavLinkClassName(isActive)}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {contactText && (
            <Link
              href={contactHref}
              aria-current={isCurrentPage(contactHref) ? "page" : undefined}
              className={`hidden min-[1180px]:inline-block ${getNavLinkClassName(isCurrentPage(contactHref))}`}
            >
              {contactText}
            </Link>
          )}

          <Link
            href={ctaHref}
            onClick={onCtaClick}
            className="hidden h-[49px] shrink-0 items-center justify-center rounded-[5px] border border-transparent bg-[#D30B22] px-2.5 text-[16px] font-normal leading-[19px] text-white transition-colors hover:bg-[#bd091e] min-[1180px]:inline-flex min-[1180px]:w-[172px]"
          >
            {ctaText}
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] min-[1180px]:hidden"
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={toggleMenu}
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-black transition-transform duration-200 ${isMenuOpen ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-black transition-opacity duration-200 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-black transition-transform duration-200 ${isMenuOpen ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id={MOBILE_MENU_ID}
        aria-label="Мобильная навигация"
        hidden={!isMenuOpen}
        className="border-t border-black/10 bg-white min-[1180px]:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4 sm:px-8">
          {navLinks.map((link) => {
            const isActive = isCurrentPage(link.href);
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={getNavLinkClassName(isActive)}
                  onClick={handleMenuLinkClick}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
          {contactText && (
            <li>
              <Link
                href={contactHref}
                aria-current={isCurrentPage(contactHref) ? "page" : undefined}
                className={getNavLinkClassName(isCurrentPage(contactHref))}
                onClick={handleMenuLinkClick}
              >
                {contactText}
              </Link>
            </li>
          )}
          {ctaText && (
            <li className="pt-2">
              <Link
                href={ctaHref}
                onClick={handleMobileCtaClick}
                className="inline-flex h-[49px] w-full items-center justify-center rounded-[5px] bg-[#D30B22] px-2.5 text-[16px] font-normal leading-[19px] text-white transition-colors hover:bg-[#bd091e]"
              >
                {ctaText}
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
