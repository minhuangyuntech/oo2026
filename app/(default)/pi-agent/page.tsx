import WeekLesson from "../../components/week-lesson";
import { getLesson } from "../../lesson-data";
import { courseMetadata } from "../../metadata";

export const metadata = courseMetadata("zh", "pi-agent");
export default function Page() {
  return <WeekLesson lang="zh" week="pi-agent" lesson={getLesson("zh", "pi-agent")} />;
}
