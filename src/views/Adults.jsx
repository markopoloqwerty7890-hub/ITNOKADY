import Link from "next/link";
import arrowForwardWhite from "../assets/courses/arrow-forward-white.svg";
import CoursesOrbit from "../sections/CoursesOrbit/CoursesOrbit";
import Testimonials from "../sections/Testimonials/Testimonials";
import ContactForm from "../sections/ContactForm/ContactForm";
import { RobotAnchorProvider } from "../components/Robot/RobotAnchorProvider";
import { getAssetSrc } from "../lib/asset-src";

export default function Adults() {
  const arrowSrc = getAssetSrc(arrowForwardWhite);
  return (
    <>
      <RobotAnchorProvider>
        <section className="w-full px-6 pb-16 pt-12 sm:px-8 lg:px-16 wide:px-20 wide:pb-[67px] wide:pt-[107px]">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 wide:grid-cols-[minmax(0,1fr)_522px] wide:gap-0">
            <div className="flex w-full max-w-[522px] flex-col wide:h-[441px] wide:pt-[22px]">
              <p className="text-center text-[16px] font-medium leading-[23px] text-black sm:text-[18px] lg:text-start wide:text-[20px]">
                МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ
              </p>
              <h1 className="mt-4 text-center text-[32px] font-bold uppercase leading-[1.14] text-[#d10c1e] sm:text-[40px] lg:text-start wide:mt-5 wide:text-[48px]">
                КУРСЫ ДЛЯ <br className="hidden wide:block" />
                ВЗРОСЛЫХ В IT
              </h1>
              <p className="mx-auto mt-5 max-w-[480px] text-center text-[16px] font-medium leading-[1.15] text-black sm:text-[18px] lg:mx-0 lg:text-start wide:mt-[30px] wide:text-[20px]">
                Освойте востребованную профессию, повысьте квалификацию или
                смените сферу деятельности. Обучение с нуля, практика на
                реальных проектах и помощь с трудоустройством.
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
        <CoursesOrbit title="Популярные курсы для взрослых" />
        <Testimonials />
        <ContactForm />
      </RobotAnchorProvider>
    </>
  );
}
