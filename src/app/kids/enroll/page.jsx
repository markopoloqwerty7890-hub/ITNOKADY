import { KidsEnrollPage } from "@/views/Kids";

export const metadata = {
  title: "Оставить заявку на детский курс | IT NOKADY",
  description: "Запись на курсы IT NOKADY для детей.",
};

export default async function KidsEnrollRoute({ searchParams }) {
  const { course = "" } = searchParams ? await searchParams : {};
  return <KidsEnrollPage initialCourse={course} />;
}
