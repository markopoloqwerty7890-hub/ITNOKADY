import Link from "next/link";
import arrowForwardWhite from "../assets/courses/arrow-forward-white.svg";
import AboutStats from "../sections/AboutStats/AboutStats";
import CoursesOrbit from "../sections/CoursesOrbit/CoursesOrbit";
import TeachersSection from "../sections/Courses/TeachersSection";
import AboutPrinciples from "../sections/AboutPrinciples/AboutPrinciples";
import ContactForm from "../sections/ContactForm/ContactForm";
import { RobotAnchorProvider } from "../components/Robot/RobotAnchorProvider";
import { getAssetSrc } from "../lib/asset-src";

export default function About() {
  const arrowSrc = getAssetSrc(arrowForwardWhite);
  return (
    <RobotAnchorProvider>
    <section className="w-full px-6 pb-16 pt-12 sm:px-8 lg:px-16 wide:px-20 wide:pb-[67px] wide:pt-[107px]">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 wide:grid-cols-[minmax(0,730px)_522px] wide:gap-[28px]">
        <div className="flex w-full max-w-[730px] flex-col wide:h-[441px] wide:pt-[22px]">
          <p className="text-center text-[16px] font-medium leading-[23px] text-black sm:text-[18px] lg:text-start wide:text-[20px]">
            МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ
          </p>
          <h1 className="mt-4 text-center text-[32px] font-bold uppercase leading-[1.14] text-[#d10c1e] sm:text-[40px] lg:text-start wide:mt-5 wide:text-[48px]">
            МЫ СОЗДАЁМ БУДУЩЕЕ ВМЕСТЕ С ВАМИ
          </h1>
          <p className="mx-auto mt-5 max-w-[540px] text-center text-[16px] font-medium leading-[1.15] text-black sm:text-[18px] lg:mx-0 lg:text-start wide:mt-[30px] wide:text-[20px]">
            IT NOKADY - это образовательная академия, где каждый может получить современные знания и начать карьеру в сфере IT.
          </p>
          <div className="mt-10 flex justify-center lg:justify-start wide:mt-auto">
            <Link
              href="/enroll"
              className="inline-flex h-[72px] w-full max-w-[305px] items-center justify-center gap-[15px] whitespace-nowrap rounded-[10px] bg-[#d30b22] px-[18px] text-[20px] font-medium leading-normal text-white shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#bd091e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] wide:h-[91px] wide:text-[24px]"
            >
              <span>Записаться на курс</span>
              {arrowSrc && (
                <img src={arrowSrc} alt="" width={35} height={35} />
              )}
            </Link>
          </div>
        </div>
        <div
          className="mx-auto aspect-[522/441] w-full max-w-[522px] bg-[#d9d9d9] wide:mx-0 wide:aspect-auto wide:h-[441px] wide:w-[522px] wide:justify-self-end"
          aria-hidden="true"
        />
      </div>
    </section>
    <AboutStats />
    <TeachersSection />
    <AboutPrinciples />
    <ContactForm />
    </RobotAnchorProvider>
  );
}
