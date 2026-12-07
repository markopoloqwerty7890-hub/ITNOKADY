import { notFound } from "next/navigation";
import CourseDetails from "@/components/Courses/CourseDetails";
import { DIRECTIONS, getDirectionById } from "@/constants/coursesCatalog";

// Страницы направлений: /courses/python, /courses/java ...
export function generateStaticParams() {
  return DIRECTIONS.map((direction) => ({ courseId: direction.id }));
}

export async function generateMetadata({ params }) {
  const { courseId } = await params;
  const direction = getDirectionById(courseId);
  return { title: direction ? `${direction.title} — IT Nokady` : "Направление не найдено — IT Nokady" };
}

export default async function CourseDetailsPage({ params }) {
  const { courseId } = await params;
  const direction = getDirectionById(courseId);
  if (!direction) notFound();
  return <CourseDetails direction={direction} />;
}
