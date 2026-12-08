import { LEARNING_STEPS } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";

function StepCircle({ step }) {
  if (step.isBakedCircle) {
    return (
      <div className="relative flex size-[197px] items-center justify-center">
        <img
          src={getAssetSrc(step.icon)}
          alt=""
          width={227}
          height={227}
          className="pointer-events-none max-w-none h-[227px] w-[227px] translate-y-[15px]"
        />
      </div>
    );
  }

  return (
    <div className="flex size-[197px] items-center justify-center rounded-full bg-black/5 shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)]">
      <img
        src={getAssetSrc(step.icon)}
        alt=""
        width={70}
        height={70}
        className="h-[70px] w-[70px]"
      />
    </div>
  );
}

export default function LearningStepsSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 xl:px-[80px] xl:pt-[44px] xl:pb-[64px]">
        <div className="text-center">
          <p className="text-[16px] font-medium uppercase text-[#d30b22] sm:text-[18px] xl:text-[20px]">
            КАК ПРОХОДИТ ОБУЧЕНИЕ
          </p>
          <h2 className="mt-[10px] text-[28px] font-medium leading-tight text-black sm:text-[34px] xl:text-[40px]">
            4 шага к новой профессии
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 xl:mt-[120px] xl:grid-cols-4 xl:gap-[41px]">
          {LEARNING_STEPS.map((step, index) => (
            <div
              key={step.id}
              className="relative flex flex-col items-center text-center"
            >
              {index < LEARNING_STEPS.length - 1 && (
                <div
                  className="pointer-events-none absolute top-[98px] left-[calc(50%+98px)] hidden h-[2px] w-[calc(100%-155px)] bg-black/20 xl:block"
                  aria-hidden="true"
                />
              )}

              <StepCircle step={step} />

              <h3 className="mt-[16px] text-[22px] font-medium leading-tight text-black xl:text-[24px]">
                {step.title}
              </h3>

              <p className="mt-[14px] max-w-[260px] text-[17px] font-normal leading-[1.2] text-[#757575] xl:text-[20px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
