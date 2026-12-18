import RobotAnchor from "../../components/Robot/RobotAnchor";
import TiltCard from "../../components/TiltCard/TiltCard";
import { COURSE_BENEFITS } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";

function BenefitCard({ benefit }) {
  return (
    <TiltCard
      maxTilt={12}
      lift={-4}
      className="flex min-h-[176px] w-full flex-col items-center justify-center gap-[15px] rounded-[20px] border border-[#d30b22] bg-white p-[10px] shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)] xl:w-[305px]"
    >
      <img
        src={getAssetSrc(benefit.icon)}
        alt=""
        width={60}
        height={60}
        className="h-[60px] w-[60px] shrink-0"
      />
      <h3 className="w-full text-center text-[22px] font-medium leading-tight text-black xl:text-[24px]">
        {benefit.title}
      </h3>
      <p className="max-w-[261px] text-center text-[17px] font-normal leading-[1.2] text-[#757575] xl:text-[20px]">
        {benefit.description}
      </p>
    </TiltCard>
  );
}

export default function CourseBenefitsSection() {
  const leftBenefits = COURSE_BENEFITS.filter((item) => item.column === "left");
  const rightBenefits = COURSE_BENEFITS.filter(
    (item) => item.column === "right",
  );
  const centerBenefit = COURSE_BENEFITS.find(
    (item) => item.column === "center",
  );

  return (
    <section className="w-full py-14">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16 xl:pt-[53px] xl:pb-[64px]">
        <div className="text-center">
          <p className="text-[16px] font-medium uppercase text-[#d30b22] sm:text-[18px] xl:text-[20px]">
            ВЫ ПОЛУЧИТЕ
          </p>
          <h2 className="mt-[10px] text-[28px] font-medium leading-tight text-black sm:text-[34px] xl:text-[40px]">
            Что входит в обучение
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2 xl:mt-[10px] xl:grid-cols-[305px_1fr_305px] xl:gap-8">
          <div className="flex flex-col gap-6 xl:gap-[28px]">
            {leftBenefits.map((benefit) => (
              <BenefitCard key={benefit.id} benefit={benefit} />
            ))}
          </div>

          <div className="flex order-last flex-col items-center gap-8 md:col-span-2 xl:order-none xl:col-span-1 xl:pt-[60px]">
            <RobotAnchor
              id="course-benefits"
              mode="local"
              pose="neutral"
              exitSide="right"
              className="hidden xl:block h-[132px] w-[118px] sm:h-[186px] sm:w-[166px] xl:h-[273px] xl:w-[244px]"
            />
            {centerBenefit && <BenefitCard benefit={centerBenefit} />}
          </div>

          <div className="flex flex-col gap-6 xl:gap-[28px]">
            {rightBenefits.map((benefit) => (
              <BenefitCard key={benefit.id} benefit={benefit} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
