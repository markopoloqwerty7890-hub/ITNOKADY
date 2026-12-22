"use client";

import Link from "next/link";
import arrowIcon from "../assets/arrow.png";
import robotImg from "../assets/Robot.png";
import locationIcon from "../assets/location_on (1).png";
import { getAssetSrc } from "../lib/asset-src";
import TiltCard from "../components/TiltCard/TiltCard";
import HeroBrandAnimation from "../components/HeroBrandAnimation";

const DEFAULT_CONTACT_CARDS = [
  {
    title: "Адрес",
    text: (
      <>
        г.Ашхабад ул. Ататюрк,<br />
        Беркарар БЦ 1 этаж
      </>
    ),
  },
  {
    title: "Телефон",
    text: (
      <>
        +993 (63) 47-11-92<br />
        +993 (63) 42-67-51
      </>
    ),
  },
  {
    title: "Instagram",
    text: "it_education_academy",
  },
  {
    title: "Tiktok",
    text: "it nokady",
  },
];

export default function Contacts({
  badge = "Международная IT-академия",
  title = (
    <>
      СВЯЖИТЕСЬ<br />С НАМИ
    </>
  ),
  description = (
    <>
      Мы всегда рады ответить на ваши<br />
      вопросы и помочь с выбором курса.
    </>
  ),
  ctaText = "Записаться на курс",
  ctaHref = "/enroll",
  arrow = arrowIcon,
  rightHeroContent = null,
  contactCards = DEFAULT_CONTACT_CARDS,
  cardIcon = locationIcon,
  robotImage = robotImg,
  showRobot = true,
}) {
  const resolvedArrow = getAssetSrc(arrow);
  const resolvedCardIcon = getAssetSrc(cardIcon);
  const resolvedRobotImage = getAssetSrc(robotImage);

  return (
    <div className="w-full font-['Roboto']">
      <section className="w-full pb-16 pt-12 lg:pb-20 lg:pt-24">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 px-6 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8 lg:px-16">
          <div className="order-last flex min-w-0 flex-col lg:order-none">
            {badge && (
              <span className="mb-5 block text-[16px] font-medium uppercase leading-normal text-black sm:text-[18px]">
                {badge}
              </span>
            )}
            <h1 className="mb-6 max-w-[397px] text-[32px] font-bold leading-[1.17] text-[#D10C1E] sm:text-[40px] lg:mb-[30px] lg:text-[46px]">
              {title}
            </h1>
            {description && (
              <p className="mb-0 max-w-[397px] text-[16px] font-medium leading-[1.28] text-black sm:text-[18px]">
                {description}
              </p>
            )}
            <Link
              href={ctaHref}
              className="mt-10 inline-flex h-[64px] w-full max-w-[257px] items-center justify-center gap-3 rounded-[10px] bg-[#D30B22] px-4 text-[18px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#bd091e] hover:shadow-xl sm:h-[72px] sm:text-[20px] lg:mt-auto lg:h-[91px] lg:gap-[15px] lg:px-[13px]"
            >
              <span>{ctaText}</span>
              {resolvedArrow && (
                <img src={resolvedArrow} alt="" className="h-7 w-7 shrink-0 object-contain lg:h-[30px] lg:w-[30px]" />
              )}
            </Link>
          </div>
          {rightHeroContent ? (
            <div className="order-first min-w-0 w-full max-w-[537px] justify-self-center lg:order-none lg:justify-self-end">
              {rightHeroContent}
            </div>
          ) : (
            <div className="order-first mx-auto aspect-[522/441] w-full min-w-0 max-w-[522px] self-center lg:order-none lg:mx-0 lg:self-start lg:justify-self-end">
              <HeroBrandAnimation className="!h-full !min-h-0" />
            </div>
          )}
        </div>
      </section>
      <section className="w-full pt-4 lg:pt-8">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-16">
          <h2 className="mb-10 text-center text-[28px] font-medium leading-normal text-black sm:text-[32px] lg:mb-[83px] lg:text-[36px]">
            Контакты
          </h2>
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            {contactCards.map((card, idx) => (
              <TiltCard
                maxTilt={12}
                lift={-4}
                key={card.id || idx}
                className="min-h-[171px] min-w-0 rounded-2xl border border-[#F2E3DC] bg-[#FAF2EE] p-6 shadow-md"
              >
                <div className="mb-6 flex items-center gap-2.5 text-[18px] font-medium text-[#D30B22] sm:text-[20px]">
                  {resolvedCardIcon && (
                    <img src={resolvedCardIcon} alt="" className="h-6 w-6 shrink-0 object-contain" />
                  )}
                  <span className="min-w-0">{card.title}</span>
                </div>
                <p className="break-words text-[16px] leading-[1.2] text-black sm:text-[18px]">
                  {card.text}
                </p>
              </TiltCard>
            ))}
          </div>
          {showRobot && resolvedRobotImage && (
            <div className="mt-12 flex justify-center lg:mt-16">
              <img
                src={resolvedRobotImage}
                alt=""
                className="h-auto w-full max-w-[270px] object-contain"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
