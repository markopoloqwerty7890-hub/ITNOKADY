"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./WhyUs.module.css";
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
const CLASSROOM_PHOTOS = [
    "/images/why-us/IMG_20261219_174829_701_9.jpg",
    "/images/why-us/IMG_20261219_174829_327_8.jpg",
    "/images/why-us/IMG_20261219_174823_221_7.jpg",
    "/images/why-us/IMG_20261219_174819_693_5.jpg",
    "/images/why-us/IMG_20261219_174819_672_3.jpg",
    "/images/why-us/IMG_20261219_174819_349_1.jpg",
    "/images/why-us/IMG_20261219_174819_350.jpg",
    "/images/why-us/IMG_20261219_175256_577.jpg",
];

export default function WhyUs() {
    const [activePhoto, setActivePhoto] = useState(0);
    const [previousPhoto, setPreviousPhoto] = useState(null);
    const [highlightedFeature, ...remainingFeatures] = FEATURES;
    const HighlightIcon = highlightedFeature.icon;

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setPreviousPhoto(activePhoto);
            setActivePhoto((activePhoto + 1) % CLASSROOM_PHOTOS.length);
        }, 5000);

        return () => window.clearInterval(intervalId);
    }, [activePhoto]);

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
          className="relative aspect-[430/307] w-full overflow-hidden bg-[#D9D9D9] min-[900px]:self-end"
          role="img"
          aria-label={`Фотография занятий в IT NOKADY, ${activePhoto + 1} из ${CLASSROOM_PHOTOS.length}`}
        >
          {previousPhoto !== null && (
            <Image
              key={`outgoing-${previousPhoto}`}
              src={CLASSROOM_PHOTOS[previousPhoto]}
              alt=""
              fill
              sizes="(max-width: 899px) 100vw, 430px"
              aria-hidden="true"
              className={`object-cover ${styles.photoOutgoing}`}
            />
          )}
          <Image
            key={`current-${activePhoto}`}
            src={CLASSROOM_PHOTOS[activePhoto]}
            alt="Занятия студентов IT NOKADY в учебном классе"
            fill
            sizes="(max-width: 899px) 100vw, 430px"
            priority={activePhoto === 0}
            className={`object-cover ${styles.photoIncoming}`}
          />
        </div>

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
