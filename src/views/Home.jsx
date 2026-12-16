"use client";

import Hero from "../components/Hero";
import CoursesOrbit from "../sections/CoursesOrbit/CoursesOrbit";
import WhyUs from "../sections/WhyUs/WhyUs";
import Stats from "../sections/Stats/Stats";
import Testimonials from "../sections/Testimonials/Testimonials";
import ContactForm from "../sections/ContactForm/ContactForm";
import { RobotAnchorProvider } from "../components/Robot/RobotAnchorProvider";
import styles from "./HomeAmbient.module.css";

export default function Home() {
  return (
    <RobotAnchorProvider>
      <div className={styles.homeAmbient} data-home-ambient="true">
        <Hero
          badge="Международная IT-академия"
          title={<>ТВОЙ ПУТЬ В IT НАЧИНАЕТСЯ ЗДЕСЬ</>}
          description={<>Практическое обучение по международным стандартам от <br />экспертов из ведущих IT-компаний мира</>}
        />
        <CoursesOrbit />
        <WhyUs />
        <Stats />
        <Testimonials />
        <ContactForm />
      </div>
    </RobotAnchorProvider>
  );
}
