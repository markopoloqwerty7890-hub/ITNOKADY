import SectionTitle from "../../components/SectionTitle/SectionTitle";
import FeatureCard from "../../components/Card/FeatureCard";
import AnimatedSection from "../../components/AnimatedSection/AnimatedSection";
import RobotAnchor from "../../components/Robot/RobotAnchor";
import { IconCertificate, IconGlobe, IconSupport, IconTeacher, } from "../../assets/icons/MiscIcons";

const FEATURES = [
    { icon: IconGlobe, label: "Практика на реальных проектах" },
    { icon: IconTeacher, label: "Опытные преподаватели-практики" },
    { icon: IconCertificate, label: "Международный сертификат" },
    { icon: IconSupport, label: "Поддержка на каждом этапе обучения" },
];
export default function WhyUs() {
    const [highlightedFeature, ...remainingFeatures] = FEATURES;
    const HighlightIcon = highlightedFeature.icon;

    return (<section id="why-us" className="container-page pt-8 pb-20 px-6 sm:px-8 lg:px-16">
      <SectionTitle
        eyebrow="Почему мы?"
        title="Почему выбирают нас"
        align="center"
        className="mb-7"
        eyebrowClassName="text-[18px] font-medium uppercase leading-normal text-[#D30B22]"
        titleClassName="text-[36px] font-medium leading-normal text-black"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 min-[900px]:grid-cols-[minmax(0,430px)_minmax(0,412px)] min-[900px]:gap-12 min-[1024px]:gap-[105px]">
        <div
          role="img"
          aria-label="Место для фотографии класса"
          className="aspect-[430/307] w-full bg-[#D9D9D9] min-[900px]:self-end"
        />

        <div className="relative h-[393px] w-full max-w-[412px] justify-self-center min-[900px]:justify-self-start">
          <div className="absolute left-[30px] top-0 flex h-[125px] w-[223px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#D30B22] bg-white px-3 text-center shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <HighlightIcon className="h-[42px] w-[42px] text-[#D30B22]" />
            <p className="text-[20px] font-medium leading-[1.2] text-black">{highlightedFeature.label}</p>
          </div>

          <span aria-hidden="true" className="absolute left-[253px] top-[125px] h-[17px] w-[17px] rounded-full bg-[#D30B22]" />
          <span aria-hidden="true" className="absolute left-[268px] top-[148px] h-[12px] w-[12px] rounded-full bg-[#D30B22]" />
          <span aria-hidden="true" className="absolute left-[281px] top-[165px] h-[8px] w-[8px] rounded-full bg-[#D30B22]" />

          <RobotAnchor
            id="why-us"
            mode="local"
            pose="neutral"
            enterSide="right"
            className="absolute bottom-0 right-0 h-[230px] w-[230px]"
          />
        </div>
      </div>

      {remainingFeatures.length > 0 && (
        <AnimatedSection className="mx-auto mt-20 grid w-full max-w-7xl grid-cols-1 gap-4 sm:grid-cols-3" stagger={0.1}>
          {remainingFeatures.map((feature) => (
            <FeatureCard key={feature.label} icon={feature.icon} label={feature.label} />
          ))}
        </AnimatedSection>
      )}
    </section>);
}
