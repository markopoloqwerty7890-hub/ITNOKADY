import principleFolder from "../../assets/about/principle-folder.svg";
import principleGroup from "../../assets/about/principle-group.svg";
import principleBusiness from "../../assets/about/principle-business.svg";
import principleChat from "../../assets/about/principle-chat.svg";
import RobotAnchor from "../../components/Robot/RobotAnchor";
import { getAssetSrc } from "../../lib/asset-src";

const ICON_SIZE_PX = 60;

const PRINCIPLES = [
  {
    id: "quality",
    title: "Качество",
    description: "Практика на реальных задачах",
    icon: principleFolder,
    place: "wide:col-start-1 wide:row-start-1",
  },
  {
    id: "growth",
    title: "Развитие",
    description: "Помощь в поиске работы после курса",
    icon: principleBusiness,
    place: "wide:col-start-3 wide:row-start-1",
  },
  {
    id: "practice",
    title: "Практика",
    description: "Поддержка опытных преподавателей",
    icon: principleGroup,
    place: "wide:col-start-1 wide:row-start-2",
  },
  {
    id: "support",
    title: "Поддержка",
    description: "Помощь и ответы на вопросы",
    icon: principleChat,
    place: "wide:col-start-3 wide:row-start-2",
  },
];

function PrincipleCard({ principle }) {
  const iconSrc = getAssetSrc(principle.icon);
  return (
    <li className={`flex w-full flex-col items-center gap-[15px] rounded-[20px] border border-[#d30b22] bg-white p-[10px] shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)] wide:w-[305px] ${principle.place}`}>
      {iconSrc && (
        <img src={iconSrc} alt="" width={ICON_SIZE_PX} height={ICON_SIZE_PX} className="shrink-0" />
      )}
      <p className="w-full text-center text-[22px] font-medium leading-[28px] text-black sm:text-[24px]">
        {principle.title}
      </p>
      <p className="w-full max-w-[229px] text-center text-[16px] font-normal leading-[23px] text-[#757575] sm:text-[20px]">
        {principle.description}
      </p>
    </li>
  );
}

export default function AboutPrinciples() {
  return (
    <section className="w-full px-6 pb-16 pt-[21px] sm:px-8 lg:px-16 wide:px-20 wide:pb-[90px]" aria-labelledby="about-principles-title">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
        <p className="text-center text-[20px] font-medium leading-[23px] text-[#d30b22]">
          НАШИ ПРИНЦИПЫ
        </p>
        <h2 id="about-principles-title" className="mt-[10px] text-center text-[32px] font-medium leading-[1.18] text-black sm:text-[40px] sm:leading-[47px]">
          Что для нас важно
        </h2>
        <div className="relative mt-8 w-full wide:mt-[45px]">
          <div className="relative z-10 mx-auto mb-8 w-fit wide:absolute wide:left-1/2 wide:top-[60px] wide:mb-0 wide:-translate-x-1/2">
            <RobotAnchor
              id="about-principles"
              mode="local"
              pose="neutral"
              enterSide="left"
              className="h-[268px] w-[244px]"
            />
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 wide:grid-cols-[305px_minmax(0,1fr)_305px] wide:gap-x-0 wide:gap-y-5">
            {PRINCIPLES.map((principle) => (
              <PrincipleCard key={principle.id} principle={principle} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
