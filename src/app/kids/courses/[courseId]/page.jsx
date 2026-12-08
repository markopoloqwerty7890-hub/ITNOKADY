import KidsCourse from "@/views/KidsCourse";

export async function generateMetadata({ params }) {
  const { courseId } = await params;
  return { title: `${courseId} — курс для детей | IT NOKADY` };
}

export default async function KidsCoursePage({ params }) {
  const { courseId } = await params;
  return <KidsCourse courseId={courseId} />;
}
