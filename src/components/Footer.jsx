"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo_footer from "../assets/Logo_footer.png";
import locationIcon from "../assets/location_on (1).png";
import callIcon from "../assets/call.png";
import mailIcon from "../assets/mail.png";
import { getAssetSrc } from "../lib/asset-src";

const DEFAULT_NAV_LINKS = [
  { name: "Главная", href: "/" },
  { name: "Курсы", href: "/courses" },
  { name: "О нас", href: "/about" },
  { name: "Для детей", href: "/kids" },
  { name: "Для взрослых", href: "/adults" },
];

const DEFAULT_COURSES = [
  "Python",
  "C++",
  "C#",
  "JavaScript",
  "Дизайн",
  "Разработка игр",
  "Компьютерная грамотность",
  "Нейросети для HR",
  "Системное администрирование",
  "Front-end",
  "Java",
];

const DEFAULT_PHONES = ["+993 (63) 47-11-92", "+993 (63) 42-67-51"];

export default function Footer({
  logoSrc = Logo_footer,
  brandName = "ITNOKADY",
  description = (
    <>
      IT-академия нового поколения. <br />
      Обучаем востребованным <br />
      профессиям и помогаем <br />
      начать в IT.
    </>
  ),
  navTitle = "Навигация",
  navLinks = DEFAULT_NAV_LINKS,
  coursesTitle = "Курсы",
  courses = DEFAULT_COURSES,
  contactsTitle = "Контакты",
  address = "г. Ашхабад, Беркарар БЦ, 1-й этаж",
  phones = DEFAULT_PHONES,
  instagram = "@itnokady",
  instagramUrl = "https://instagram.com/itnokady",
  icons = {
    location: locationIcon,
    call: callIcon,
    mail: mailIcon,
  },
}) {
  const pathname = usePathname();
  const kidsFooter = pathname === "/kids" || pathname.startsWith("/kids/");
  const resolvedLogoSrc = getAssetSrc(logoSrc);
  const resolvedIcons = {
    location: getAssetSrc(icons.location),
    call: getAssetSrc(icons.call),
    mail: getAssetSrc(icons.mail),
  };

  return (
    <footer className={kidsFooter ? "kids-footer mt-16 w-full bg-black text-gray-300" : "site-footer mt-16 w-full bg-black py-10 text-gray-300"}>
      <div className={kidsFooter ? "kids-footer-content mx-auto  px-6 sm:px-8 lg:px-16 py-9 grid grid-cols-2 items-start gap-6 sm:grid-cols-4" : "site-footer-content mx-auto grid max-w-7xl grid-cols-1 items-start px-6 sm:px-8 lg:px-16 py-10 gap-8 md:grid-cols-2 lg:grid-cols-4"}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            {resolvedLogoSrc && (
              <img
                src={resolvedLogoSrc}
                alt={`${brandName} Logo`}
              className={kidsFooter ? "h-6 w-auto object-contain xl:h-8 2xl:h-10" : "h-8 w-auto object-contain"}
              />
            )}
            <p className={kidsFooter ? "text-xl font-bold text-red-500 xl:text-3xl 2xl:text-[44px]" : "text-3xl font-bold text-red-500"}>{brandName}</p>
          </div>
          {description && (
            <p className={kidsFooter ? "text-[10px] leading-relaxed text-gray-400 xl:text-sm 2xl:text-lg" : "text-sm leading-relaxed text-gray-400"}>{description}</p>
          )}
        </div>

        <nav className={kidsFooter ? "flex flex-col text-[10px] xl:text-base 2xl:text-2xl" : "flex flex-col text-xl"}>
          <h2 className={kidsFooter ? "mb-2 text-sm font-medium text-red-500 xl:text-2xl 2xl:text-[44px]" : "mb-2 text-4xl font-bold text-red-500"}>{navTitle}</h2>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative group w-max transition-colors hover:text-white py-1 ${kidsFooter ? "text-[10px] xl:text-base 2xl:text-2xl" : ""}`}
            >
              {link.name}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <nav className={kidsFooter ? "flex flex-col gap-1 text-[10px] xl:gap-2 xl:text-base 2xl:text-2xl" : "flex flex-col gap-2 text-xl"}>
          <h2 className={kidsFooter ? "mb-2 text-sm font-medium text-red-500 xl:text-2xl 2xl:text-[44px]" : "mb-2 text-4xl font-bold text-red-500"}>{coursesTitle}</h2>
          {courses.map((course, index) => (
            <Link
              key={course}
              href="/courses"
              className={`relative group w-max transition-colors hover:text-white py-1 ${kidsFooter ? `text-[10px] xl:text-base 2xl:text-2xl ${index >= 6 ? "kids-footer-course-extra" : ""}` : ""}`}
            >
              {course}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className={kidsFooter ? "flex flex-col gap-3 xl:gap-4 2xl:gap-5" : "flex flex-col gap-3"}>
          <h2 className={kidsFooter ? "mb-2 text-sm font-medium text-red-500 xl:text-2xl 2xl:text-[44px]" : "mb-2 text-4xl font-bold text-red-500"}>{contactsTitle}</h2>
          <ul className={kidsFooter ? "space-y-2 text-[10px] text-gray-300 xl:space-y-4 xl:text-base 2xl:space-y-5 2xl:text-2xl" : "space-y-4 text-xl text-gray-300"}>
            {address && (
              <li className="flex items-start gap-3">
                {resolvedIcons.location && (
                  <img
                    src={resolvedIcons.location}
                    alt="Location"
                    className={kidsFooter ? "mt-0.5 h-3 w-3 shrink-0 object-contain xl:mt-1 xl:h-5 xl:w-5 2xl:h-7 2xl:w-7" : "mt-1 h-[30px] w-[30px] shrink-0 object-contain"}
                  />
                )}
                <span>{address}</span>
              </li>
            )}

            {phones.length > 0 && (
              <li className="flex items-start gap-3">
                {resolvedIcons.call && (
                  <img
                    src={resolvedIcons.call}
                    alt="Phone"
                    className={kidsFooter ? "mt-0.5 h-3 w-3 shrink-0 object-contain xl:mt-1 xl:h-5 xl:w-5 2xl:h-7 2xl:w-7" : "mt-1 h-[30px] w-[30px] shrink-0 object-contain"}
                  />
                )}
                <div className="flex flex-col gap-1">
                  {phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
            )}

            {instagram && (
              <li className="flex items-center gap-3">
                {resolvedIcons.mail && (
                  <img
                    src={resolvedIcons.mail}
                    alt="Mail"
                    className={kidsFooter ? "h-3 w-3 shrink-0 object-contain xl:h-5 xl:w-5 2xl:h-7 2xl:w-7" : "h-[30px] w-[30px] shrink-0 object-contain"}
                  />
                )}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {instagram}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
