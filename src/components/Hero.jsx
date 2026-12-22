"use client";

import Link from "next/link";
import AnimatedSection from "./AnimatedSection/AnimatedSection";
import HeroBrandAnimation from "./HeroBrandAnimation";
import arrowIcon from "../assets/arrow.png";
import { getAssetSrc } from "../lib/asset-src";

export default function Hero({
  badge = "Международная IT-академия",
  title = (
    <>
      СВЯЖИТЕСЬ
      <br />С НАМИ
    </>
  ),
  description = (
    <>
      Мы всегда рады ответить на ваши
      <br />
      вопросы и помочь с выбором курса.
    </>
  ),
  buttonText = "Записаться на курс",
  buttonLink = "/enroll",
  icon = arrowIcon,
  rightContent = null,
  titleClassName = "",
}) {
  const resolvedIcon = getAssetSrc(icon);

  return (
    <section
      id="hero"
      className="w-full pt-16 pb-20 lg:pt-24 lg:pb-[105px]"
    >
      <AnimatedSection
        className="mx-auto grid w-full px-6 sm:px-8 lg:px-16 max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8"
        stagger={0.15}
      >
        <div className="order-last lg:order-none w-full flex flex-col h-full">
          <div className="flex w-full flex-col">
            {badge && (
              <span className="mb-5 block text-[18px] font-medium uppercase leading-normal text-black">
                {badge}
              </span>
            )}

            <h1
              className={`${titleClassName} mb-[30px] text-[46px] font-bold leading-[1.17] text-[#D10C1E]`}
            >
              {title}
            </h1>

            {description && (
              <p className="mb-0 text-[18px] font-medium leading-[1.28] text-black">
                {description}
              </p>
            )}
          </div>

          <Link
            href={buttonLink}
            className="mt-12 inline-flex h-[91px] w-[257px] items-center justify-center gap-[15px] rounded-[10px] bg-[#D30B22] px-[13px] text-[20px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#bd091e] hover:shadow-xl"
          >
            <span>{buttonText}</span>
            {resolvedIcon && (
              <img
                src={resolvedIcon}
                alt="arrow"
                className="h-[30px] w-[30px] shrink-0 object-contain"
              />
            )}
          </Link>
        </div>

        {rightContent ? (
          <div className="order-first w-full lg:order-none">{rightContent}</div>
        ) : (
          <div className="order-first aspect-[522/441] w-full max-w-[522px] lg:order-none lg:justify-self-end">
            <HeroBrandAnimation className="!h-full !min-h-0" />
          </div>
        )}
      </AnimatedSection>
    </section>
  );
}
