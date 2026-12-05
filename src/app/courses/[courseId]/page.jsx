import { notFound } from "next/navigation";
import CourseDetails from "@/components/Courses/CourseDetails";
import { COURSES, getCourseById } from "@/constants/coursesCatalog";

// Заранее строим страницы для всех курсов из каталога: /courses/python, /courses/java ...
export function generateStaticParams() {
  return COURSES.map((course) => ({ courseId: course.id }));
}

export async function generateMetadata({ params }) {
  const { courseId } = await params;
  const course = getCourseById(courseId);
  return { title: course ? `${course.title} — IT Nokady` : "Курс не найден — IT Nokady" };
}

export default async function CourseDetailsPage({ params }) {
  const { courseId } = await params;
  const course = getCourseById(courseId);
  if (!course) notFound();
  return <CourseDetails course={course} />;
}
