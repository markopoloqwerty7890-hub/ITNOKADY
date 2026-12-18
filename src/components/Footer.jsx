"use client";

import Link from "next/link";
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
  { name: "Контакты", href: "/contacts" },
];

const DEFAULT_COURSES = [
  { name: "Frontend", href: "/courses/code" },
  { name: "Python", href: "/courses/python" },
  { name: "C++", href: "/courses/cpp" },
  { name: "C#", href: "/courses/csharp" },
  { name: "JavaScript", href: "/courses/js" },
  { name: "UI/UX Design", href: "/courses/design" },
];

const DEFAULT_PHONES = ["+993 (63) 47-11-92", "+993 (63) 42-67-51"];

function normalizeCourseLink(course) {
  if (typeof course === "string") {
    return { name: course, href: "/courses" };
  }
  return course;
}

export default function Footer({
  logoSrc = Logo_footer,
  brandName = "IT NOKADY",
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
  address = "г.Ашхабад Беркарар БЦ 1 этаж",
  phones = DEFAULT_PHONES,
  instagram = "@itnokady",
  instagramUrl = "https://instagram.com/itnokady",
  icons = {
    location: locationIcon,
    call: callIcon,
    mail: mailIcon,
  },
}) {
  const resolvedLogoSrc = getAssetSrc(logoSrc);
  const resolvedIcons = {
    location: getAssetSrc(icons.location),
    call: getAssetSrc(icons.call),
    mail: getAssetSrc(icons.mail),
  };

  return (
    <footer className="kids-footer mt-16 w-full bg-black text-[#8C8C8C]">
      <div className="kids-footer-content mx-auto grid grid-cols-2 items-start gap-6 px-6 py-9 sm:grid-cols-4 sm:gap-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.85fr)_minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-10 lg:px-16 lg:py-16">
        <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
          <div className="flex items-center gap-2.5">
            {resolvedLogoSrc && (
              <img
                src={resolvedLogoSrc}
                alt={`${brandName} Logo`}
                className="h-6 w-auto object-contain sm:h-7 lg:h-[30px]"
              />
            )}
            <p className="text-xl font-bold tracking-tight text-[#8C8C8C] sm:text-[22px] lg:text-[26px]">
              {brandName}
            </p>
          </div>
          {description && (
            <p className="text-[10px] leading-relaxed text-[#8C8C8C] sm:text-xs lg:text-[13px] lg:leading-[1.45]">
              {description}
            </p>
          )}
        </div>

        <nav className="flex min-w-0 flex-col text-[10px] sm:text-xs lg:text-[14px]">
          <h2 className="mb-2 text-sm font-medium text-[#D30B22] sm:mb-3 sm:text-base lg:text-[18px]">
            {navTitle}
          </h2>
          {navLinks.map((link) => (
            <Link
              key={link.href + link.name}
              href={link.href}
              className="group relative w-fit max-w-full py-1 text-[10px] text-[#8C8C8C] transition-colors hover:text-white sm:text-xs lg:py-[5px] lg:text-[14px]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <nav className="flex min-w-0 flex-col text-[10px] sm:text-xs lg:text-[14px]">
          <h2 className="mb-2 text-sm font-medium text-[#D30B22] sm:mb-3 sm:text-base lg:text-[18px]">
            {coursesTitle}
          </h2>
          {courses.map((courseItem, index) => {
            const course = normalizeCourseLink(courseItem);
            return (
              <Link
                key={`${course.href}-${course.name}`}
                href={course.href}
                className={`group relative w-fit max-w-full py-1 text-[10px] text-[#8C8C8C] transition-colors hover:text-white sm:text-xs lg:py-[5px] lg:text-[14px] ${index >= 6 ? "kids-footer-course-extra" : ""}`}
              >
                {course.name}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
        </nav>

        <div className="flex min-w-0 flex-col">
          <h2 className="mb-2 text-sm font-medium text-[#D30B22] sm:mb-3 sm:text-base lg:text-[18px]">
            {contactsTitle}
          </h2>
          <ul className="space-y-2 text-[10px] text-[#8C8C8C] sm:space-y-3 sm:text-xs lg:space-y-3.5 lg:text-[14px]">
            {address && (
              <li className="flex min-w-0 items-start gap-2.5 lg:gap-3">
                {resolvedIcons.location && (
                  <img
                    src={resolvedIcons.location}
                    alt="Location"
                    className="mt-0.5 h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px]"
                  />
                )}
                <span className="min-w-0">{address}</span>
              </li>
            )}

            {phones.length > 0 && (
              <li className="flex min-w-0 items-start gap-2.5 lg:gap-3">
                {resolvedIcons.call && (
                  <img
                    src={resolvedIcons.call}
                    alt="Phone"
                    className="mt-0.5 h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px]"
                  />
                )}
                <div className="flex min-w-0 flex-col gap-1 lg:gap-1.5">
                  {phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="transition-colors hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
            )}

            {instagram && (
              <li className="flex min-w-0 items-center gap-2.5 lg:gap-3">
                {resolvedIcons.mail && (
                  <img
                    src={resolvedIcons.mail}
                    alt="Mail"
                    className="h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px]"
                  />
                )}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-white"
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
