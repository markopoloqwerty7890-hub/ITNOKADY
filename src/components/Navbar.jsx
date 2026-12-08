"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "../assets/logo.png";
import { getAssetSrc } from "../lib/asset-src";

const DEFAULT_NAV_LINKS = [
  { name: "Главная", href: "/" },
  { name: "Курсы", href: "/courses" },
  { name: "О нас", href: "/about" },
  { name: "Для детей", href: "/kids" },
  { name: "Для взрослых", href: "/adults" },
];

export default function Navbar({
  logoSrc = Logo,
  brandName = "ITNOKADY",
  brandHref = "/",
  navLinks = DEFAULT_NAV_LINKS,
  contactText = "Контакты",
  contactHref = "/contacts",
  ctaText = "Записаться на курс",
  ctaHref = "/enroll",
  onCtaClick,
}) {
  const pathname = usePathname();
  const isKidsPage = pathname === "/kids" || pathname.startsWith("/kids/");
  const [menuOpen, setMenuOpen] = useState(false);
  const [soonNotice, setSoonNotice] = useState(false);
  const resolvedLogoSrc = getAssetSrc(logoSrc);
  const showSoonNotice = () => {
    setSoonNotice(true);
    window.setTimeout(() => setSoonNotice(false), 2200);
  };

  // На детских страницах работают только ссылки на главную и раздел детей;
  // другие пункты показывают уведомление, сохраняя эффект основной шапки.
  const renderNavItem = (link, mobile = false) => {
    const active = isKidsPage && link.href === "/kids";
    const className = `relative group block py-1 font-medium transition-colors hover:text-red-600 ${mobile ? "w-full text-left text-sm" : "text-lg"}`;
    const underline = <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />;
    if (isKidsPage && link.href !== "/" && link.href !== "/kids") {
      return <button key={link.name} type="button" className={`${className} border-0 bg-transparent`} style={{ font: "inherit", cursor: "pointer" }} onClick={showSoonNotice}>{link.name}{underline}</button>;
    }
    return <Link key={link.name} href={link.href} className={className} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{link.name}{underline}</Link>;
  };

  return (
    <header className={isKidsPage ? "kids-navbar sticky top-0 z-50 w-full bg-white px-5 pt-[13px] pb-0 text-black shadow-none transition-all md:px-0" : "sticky top-0 z-50 w-full bg-white px-6 py-4 text-black shadow-md transition-all md:px-16"}>
      <div className={isKidsPage ? "kids-navbar-content mx-auto flex items-center justify-between border-b border-gray-300 pb-[13px]" : "mx-auto flex max-w-7xl items-center justify-between"}>
        {isKidsPage ? <Link href="/" className="kids-navbar-logo flex items-center" aria-label="На главную IT NOKADY">
          <img src="/images/kids/figma-assets/brand-logo.svg" alt={`${brandName} Logo`} width="246" height="46" />
        </Link> : <Link href={brandHref} className="flex items-center gap-2.5">
          {resolvedLogoSrc && <img src={resolvedLogoSrc} alt={`${brandName} Logo`} className="h-8 w-auto object-contain" />}
          <span className="font-bold text-xl tracking-tight">{brandName}</span>
        </Link>}

        <nav className={isKidsPage ? "hidden items-center lg:flex" : "hidden items-center md:flex"}>
          <ul className={isKidsPage ? "flex items-center gap-6" : "flex items-center gap-8"}>
            {navLinks.map((link) => <li key={link.name}>{isKidsPage ? renderNavItem(link) : <Link href={link.href} className="relative group block py-1 font-medium transition-colors hover:text-red-600">{link.name}<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" /></Link>}</li>)}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          {contactText && (
            isKidsPage ? <button type="button" onClick={showSoonNotice} className="relative group hidden cursor-pointer border-0 bg-transparent px-2.5 py-1 text-lg transition-colors hover:text-red-600 lg:inline-block">{contactText}<span className="absolute bottom-0 left-2.5 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-[calc(100%-1.25rem)]" /></button> : <Link
              href={contactHref}
              className="hidden sm:inline-block relative group py-1 font-medium transition-colors hover:text-red-600"
            >
              {contactText}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          )}

          <Link
            href={isKidsPage ? "/kids/enroll" : ctaHref}
            onClick={onCtaClick}
            className={isKidsPage ? "hidden h-[44px] items-center justify-center rounded-xl border border-transparent bg-[#E31B23] px-6 text-base font-semibold text-white transition-colors hover:bg-[#c91420] sm:inline-flex" : "inline-flex items-center justify-center rounded-xl border border-transparent bg-[#E31B23] px-6 py-2.5 font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-gray-200 hover:bg-white hover:text-[#E31B23] hover:shadow-lg active:translate-y-0"}
          >
            {ctaText}
          </Link>
          {isKidsPage && <button type="button" className="rounded p-2 lg:hidden" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <img src="/images/kids/figma-assets/menu.svg" alt="" className="h-4 w-5" />
          </button>}
        </div>
      </div>
      {isKidsPage && menuOpen && <nav className="absolute left-0 right-0 top-full border-t bg-white p-4 shadow-md lg:hidden"><div className="mx-auto grid max-w-[1276px] gap-2">{navLinks.map((link) => renderNavItem(link, true))}<span className="px-2.5 py-1 text-sm">Контакты</span><Link href="/kids/enroll" onClick={() => setMenuOpen(false)} className="mt-2 rounded bg-[#E31B23] px-3 py-2 text-center text-sm text-white">{ctaText}</Link></div></nav>}
      {isKidsPage && menuOpen && <nav className="absolute left-0 right-0 top-full border-t bg-white p-4 shadow-md lg:hidden"><div className="mx-auto grid max-w-[1276px] gap-2">{navLinks.map((link) => renderNavItem(link, true))}<button type="button" onClick={showSoonNotice} className="relative group block w-full py-1 text-left text-sm transition-colors hover:text-red-600">{contactText}<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" /></button><Link href="/kids/enroll" onClick={() => setMenuOpen(false)} className="mt-2 rounded bg-[#E31B23] px-3 py-2 text-center text-sm text-white">{ctaText}</Link></div></nav>}
      {isKidsPage && soonNotice && <div role="status" aria-live="polite" className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-lg bg-[#171717] px-5 py-3 text-sm text-white shadow-xl">Скоро будет</div>}
    </header>
  );
}
