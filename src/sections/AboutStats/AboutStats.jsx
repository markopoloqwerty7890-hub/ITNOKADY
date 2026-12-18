import schoolIcon from "../../assets/about/school.svg";
import contactsIcon from "../../assets/about/import-contacts.svg";
import businessCenterIcon from "../../assets/about/business-center.svg";
import trophyIcon from "../../assets/about/rewarded-ads.svg";
import statDivider from "../../assets/about/stat-divider.svg";
import AnimatedCounter from "../../components/AnimatedCounter/AnimatedCounter";
import { getAssetSrc } from "../../lib/asset-src";

const ABOUT_STATS = [
  { icon: schoolIcon, iconWidth: 70, iconHeight: 57, value: "1000+", label: "Студентов" },
  { icon: contactsIcon, iconWidth: 70, iconHeight: 51, value: "25+", label: "Курсов" },
  { icon: businessCenterIcon, iconWidth: 70, iconHeight: 66, value: "95%", label: "Довольных выпускников" },
  { icon: trophyIcon, iconWidth: 70, iconHeight: 70, value: "5", label: "Лет опыта" },
];

const DIVIDER_WIDTH_PX = 62;
const DIVIDER_HEIGHT_PX = 1;

function AboutStatItem({ stat }) {
  const iconSrc = getAssetSrc(stat.icon);
  return (
    <li className="flex w-1/2 min-w-0 justify-center px-2 py-6 sm:px-3 lg:w-auto lg:flex-1 lg:px-3 lg:py-0">
      <div className="flex w-full min-w-0 max-w-[261px] flex-col items-center gap-[15px] text-center">
        {iconSrc && (
          <img src={iconSrc} alt="" width={stat.iconWidth} height={stat.iconHeight} />
        )}
        <AnimatedCounter
          as="p"
          value={stat.value}
          className="text-[32px] font-medium leading-[38px] text-[#d30b22] sm:text-[40px] sm:leading-[47px]"
        />
        <p className="max-w-full text-balance text-[16px] font-normal leading-[23px] text-[#757575] sm:text-[20px]">
          {stat.label}
        </p>
      </div>
    </li>
  );
}

function AboutStatDivider({ src }) {
  return (
    <li aria-hidden="true" className="relative hidden h-[62px] w-px shrink-0 lg:block">
      <img
        src={src}
        alt=""
        width={DIVIDER_WIDTH_PX}
        height={DIVIDER_HEIGHT_PX}
        className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90"
      />
    </li>
  );
}

export default function AboutStats() {
  const dividerSrc = getAssetSrc(statDivider);
  return (
    <section className="w-full pt-[33px]" aria-label="Показатели академии">
      <div className="bg-black shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)]">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center px-6 sm:px-8 lg:min-h-[220px] lg:flex-nowrap lg:justify-between lg:px-16 lg:py-8">
          {ABOUT_STATS.map((stat, index) => (
            <AboutStatGroup key={stat.label} stat={stat} dividerSrc={dividerSrc} showDivider={index > 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function AboutStatGroup({ stat, dividerSrc, showDivider }) {
  return (
    <>
      {showDivider && dividerSrc && <AboutStatDivider src={dividerSrc} />}
      <AboutStatItem stat={stat} />
    </>
  );
}
