import Link from "next/link";
import arrowForwardWhite from "../../assets/courses/arrow-forward-white.svg";
import { getAssetSrc } from "../../lib/asset-src";

export default function CoursesHero() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-16 sm:px-8 lg:px-12 xl:px-[80px] xl:pt-[114px] xl:pb-[67px]">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row md:items-center lg:gap-8">
          <div className="w-full max-w-[730px]">
            
          <div
            className="h-[260px] lg:hidden w-full shrink-0 bg-[#d9d9d9] sm:h-[340px] lg:h-[380px] lg:w-[440px] xl:h-[441px] xl:w-[522px] mb-17"
            aria-hidden="true"
          />
            <p className="text-[15px] text-center lg:text-start font-medium uppercase tracking-wide text-black sm:text-[18px] xl:text-[20px]">
              МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ
            </p>

            <h1 className="mt-[13px] text-center lg:text-start text-[30px] font-bold uppercase leading-[1.14] text-[#d10c1e] sm:text-[40px] xl:text-[48px]">
              ВЫБЕРИТЕ КУРС, КОТОРЫЙ ИЗМЕНИТ ВАШУ КАРЬЕРУ
            </h1>

            <p className="mt-[22px]  text-center lg:text-start max-w-[730px] text-[16px] font-medium leading-[1.3] text-black sm:text-[18px] xl:text-[20px]">
              Практические программы обучения по востребованным IT-направлениям.
              От первого занятия до трудоустройства
            </p>

            <div className="justify-center lg:justify-start flex mt-8 xl:mt-[54px]">
              <Link
                href="/enroll"
                className="inline-flex h-[72px] w-full items-center justify-center gap-[15px] rounded-[10px] bg-[#d30b22] px-[30px] py-[25px] text-[20px] font-medium text-white shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#b5091d] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] sm:w-[305px] xl:h-[91px] xl:text-[24px]"
              >
                <span>Записаться на курс</span>
                <img
                  src={getAssetSrc(arrowForwardWhite)}
                  alt=""
                  width={35}
                  height={35}
                  className="h-[26px] w-[26px] shrink-0 xl:h-[35px] xl:w-[35px]"
                />
              </Link>
            </div>
          </div>

          <div
            className="h-[260px] hidden lg:inline w-full shrink-0 bg-[#d9d9d9] sm:h-[340px] lg:h-[380px] lg:w-[440px] xl:h-[441px] xl:w-[522px]"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
