import WeekLesson from "../../components/week-lesson";
import { getLesson } from "../../lesson-data";
import { courseMetadata } from "../../metadata";

export const metadata = courseMetadata("zh", "orca");
export default function Page() {
  return <WeekLesson lang="zh" week="orca" lesson={getLesson("zh", "orca")} />;
}
