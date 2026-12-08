import { notFound } from "next/navigation";
import CourseDetail from "@/views/CourseDetail";
import { COURSES_CATALOG, getCourseBySlug } from "@/constants/coursesCatalog";

export function generateStaticParams() {
  return COURSES_CATALOG.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Курс не найден — IT Nokady" };
  }
  return {
    title: `${course.title} — IT Nokady`,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return <CourseDetail course={course} />;
}
