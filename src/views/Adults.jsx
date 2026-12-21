import Link from "next/link";
import arrowForwardWhite from "../assets/courses/arrow-forward-white.svg";
import CoursesOrbit from "../sections/CoursesOrbit/CoursesOrbit";
import Testimonials from "../sections/Testimonials/Testimonials";
import ContactForm from "../sections/ContactForm/ContactForm";
import { RobotAnchorProvider } from "../components/Robot/RobotAnchorProvider";
import HeroBrandAnimation from "../components/HeroBrandAnimation";
import { getAssetSrc } from "../lib/asset-src";

export default function Adults() {
  const arrowSrc = getAssetSrc(arrowForwardWhite);
  return (
    <>
      <RobotAnchorProvider>
        <section className="w-full pb-16 pt-12 lg:pb-[67px] lg:pt-24">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 px-6 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8 lg:px-16">
            <div className="order-last flex min-w-0 flex-col lg:order-none">
              <p className="text-center text-[16px] font-medium leading-[23px] text-black sm:text-[18px] lg:text-start lg:text-[20px]">
                МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ
              </p>
              <h1 className="mt-4 text-balance text-center text-[32px] font-bold uppercase leading-[1.14] text-[#d10c1e] sm:text-[40px] lg:text-start lg:text-[44px] xl:text-[48px]">
                КУРСЫ ДЛЯ <br className="hidden lg:block" />
                ВЗРОСЛЫХ В IT
              </h1>
              <p className="mx-auto mt-5 max-w-[480px] text-center text-[16px] font-medium leading-[1.15] text-black sm:text-[18px] lg:mx-0 lg:max-w-[560px] lg:text-start lg:text-[20px]">
                Освойте востребованную профессию, повысьте квалификацию или
                смените сферу деятельности. Обучение с нуля, практика на
                реальных проектах и помощь с трудоустройством.
              </p>
              <div className="mt-10 flex w-full justify-center lg:mt-auto lg:justify-start lg:pt-8">
                <Link
                  href="/enroll"
                  className="inline-flex h-[64px] w-full max-w-[305px] items-center justify-center gap-3 whitespace-nowrap rounded-[10px] bg-[#d30b22] px-4 text-[18px] font-medium leading-normal text-white shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#bd091e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] sm:h-[72px] sm:text-[20px] lg:h-[91px] lg:gap-[15px] lg:text-[24px]"
                >
                  <span>Записаться на курс</span>
                  {arrowSrc && (
                    <img src={arrowSrc} alt="" width={35} height={35} className="h-7 w-7 shrink-0 lg:h-[35px] lg:w-[35px]" />
                  )}
                </Link>
              </div>
            </div>
            <div className="order-first mx-auto aspect-[522/441] w-full min-w-0 max-w-[522px] self-center justify-self-center lg:order-none lg:mx-0 lg:self-start lg:justify-self-end">
              <HeroBrandAnimation className="!h-full !min-h-0" />
            </div>
          </div>
        </section>
        <CoursesOrbit title="Популярные курсы для взрослых" />
        <Testimonials />
        <ContactForm />
      </RobotAnchorProvider>
    </>
  );
}
