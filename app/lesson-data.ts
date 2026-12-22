import orca from "../content/orca-lessons.json";
import week16 from "../content/week16-lessons.json";
import week15 from "../content/week15-lessons.json";
import week14 from "../content/week14-lessons.json";
import week13 from "../content/week13-lessons.json";
import pi from "../content/pi-agent-lessons.json";
import ubuntu from "../content/ubuntu-lessons.json";
import databases from "../content/database-lessons.json";
import lessons from "../content/lessons.json";
import type { Language, Lesson, UnitId } from "./data";
export function getLesson(lang: Language, week: UnitId): Lesson {
  if (week === 16) return week16[lang] as Lesson;
  if (week === 15) return week15[lang] as Lesson;
  if (week === 14) return week14[lang] as Lesson;
  if (week === 13) return week13[lang] as Lesson;
  if (week === "orca") return orca[lang] as Lesson;
  if (week === "pi-agent") return pi[lang] as Lesson;
  if (week === "ubuntu-deploy") return ubuntu[lang] as Lesson;
  if (week === "databases") return databases[lang] as Lesson;
  return (lessons as Record<string, Lesson>)[`${lang}-${week}`];
}
