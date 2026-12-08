"use client";

import CoursesHero from "../sections/Courses/CoursesHero";
import CoursesCatalogSection from "../sections/Courses/CoursesCatalogSection";
import CourseBenefitsSection from "../sections/Courses/CourseBenefitsSection";
import LearningStepsSection from "../sections/Courses/LearningStepsSection";
import TeachersSection from "../sections/Courses/TeachersSection";
import ContactForm from "../sections/ContactForm/ContactForm";

export default function Courses() {
  return (
    <div className="w-full bg-white">
      <CoursesHero />
      <CoursesCatalogSection />
      <CourseBenefitsSection />
      <LearningStepsSection />
      <TeachersSection />
      <ContactForm
        robotExitSide="left"
        robotClassName="w-[120px] h-[134px] sm:w-[168px] sm:h-[186px] lg:w-[241px] lg:h-[268px] object-contain"
      />
    </div>
  );
}
