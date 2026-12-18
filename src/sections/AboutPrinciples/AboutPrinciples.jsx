import principleFolder from "../../assets/about/principle-folder.svg";
import principleGroup from "../../assets/about/principle-group.svg";
import principleBusiness from "../../assets/about/principle-business.svg";
import principleChat from "../../assets/about/principle-chat.svg";
import RobotAnchor from "../../components/Robot/RobotAnchor";
import TiltCard from "../../components/TiltCard/TiltCard";
import { getAssetSrc } from "../../lib/asset-src";

const ICON_SIZE_PX = 60;

const PRINCIPLES = [
  {
    id: "quality",
    title: "Качество",
    description: "Практика на реальных задачах",
    icon: principleFolder,
    place: "xl:col-start-1 xl:row-start-1 xl:justify-self-start",
  },
  {
    id: "growth",
    title: "Развитие",
    description: "Помощь в поиске работы после курса",
    icon: principleBusiness,
    place: "xl:col-start-3 xl:row-start-1 xl:justify-self-end",
  },
  {
    id: "practice",
    title: "Практика",
    description: "Поддержка опытных преподавателей",
    icon: principleGroup,
    place: "xl:col-start-1 xl:row-start-2 xl:justify-self-start",
  },
  {
    id: "support",
    title: "Поддержка",
    description: "Помощь и ответы на вопросы",
    icon: principleChat,
    place: "xl:col-start-3 xl:row-start-2 xl:justify-self-end",
  },
];

function PrincipleCard({ principle }) {
  const iconSrc = getAssetSrc(principle.icon);
  return (
    <TiltCard
      as="li"
      maxTilt={12}
      lift={-4}
      className={`flex w-full min-w-0 flex-col items-center gap-[15px] rounded-[20px] border border-[#d30b22] bg-white p-[10px] shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)] xl:max-w-[305px] ${principle.place}`}
    >
      {iconSrc && (
        <img src={iconSrc} alt="" width={ICON_SIZE_PX} height={ICON_SIZE_PX} className="shrink-0" />
      )}
      <p className="w-full text-center text-[22px] font-medium leading-[28px] text-black sm:text-[24px]">
        {principle.title}
      </p>
      <p className="w-full max-w-[229px] text-center text-[16px] font-normal leading-[23px] text-[#757575] sm:text-[20px]">
        {principle.description}
      </p>
    </TiltCard>
  );
}

export default function AboutPrinciples() {
  return (
    <section className="w-full pb-16 pt-[21px] lg:pb-20" aria-labelledby="about-principles-title">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 sm:px-8 lg:px-16">
        <p className="text-center text-[20px] font-medium leading-[23px] text-[#d30b22]">
          НАШИ ПРИНЦИПЫ
        </p>
        <h2 id="about-principles-title" className="mt-[10px] text-center text-[32px] font-medium leading-[1.18] text-black sm:text-[40px] sm:leading-[47px]">
          Что для нас важно
        </h2>
        <div className="relative mt-8 w-full min-w-0 xl:mt-[45px]">
          <div className="relative z-10 mx-auto mb-8 w-fit xl:absolute xl:left-1/2 xl:top-[60px] xl:mb-0 xl:-translate-x-1/2">
            <RobotAnchor
              id="about-principles"
              mode="local"
              pose="neutral"
              enterSide="left"
              className="h-[200px] w-[180px] sm:h-[240px] sm:w-[220px] xl:h-[268px] xl:w-[244px]"
            />
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[minmax(0,305px)_minmax(240px,1fr)_minmax(0,305px)] xl:gap-x-6 xl:gap-y-5">
            {PRINCIPLES.map((principle) => (
              <PrincipleCard key={principle.id} principle={principle} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
