import type { SkillMastery, StudyPlan, StudyPlanTask } from "./types";
import { getSkill } from "./curriculum";
import { todayIso } from "./storage";

/** Roughly how many tasks a study plan should contain per minute budget.
 * Kept intentionally light so the plan feels achievable, not overwhelming. */
function taskCountForMinutes(minutes: number): number {
  if (minutes <= 15) return 2;
  if (minutes <= 30) return 3;
  if (minutes <= 45) return 4;
  if (minutes <= 60) return 5;
  return 6;
}

export function generateStudyPlan(
  minutes: number,
  weakSkillIds: string[],
  mastery: Record<string, SkillMastery>,
  hasErrors: boolean
): StudyPlan {
  const taskCount = taskCountForMinutes(minutes);
  const tasks: StudyPlanTask[] = [];

  const practiced = Object.keys(mastery);
  const primarySkill = weakSkillIds[0] ?? practiced[0] ?? "mm-percent-of-number";
  const primarySkillName = getSkill(primarySkill)?.name ?? "your next skill";

  tasks.push({
    id: "t1",
    label: `Practice 10 questions on ${primarySkillName}`,
    kind: "practice",
    targetId: primarySkill,
    targetCount: 10,
    done: false,
  });

  if (taskCount >= 2) {
    const lessonSkill = weakSkillIds[1] ?? weakSkillIds[0] ?? primarySkill;
    tasks.push({
      id: "t2",
      label: `Learn: ${getSkill(lessonSkill)?.name ?? "a new skill"}`,
      kind: "lesson",
      targetId: lessonSkill,
      done: false,
    });
  }

  if (taskCount >= 3) {
    const secondSkill = weakSkillIds[1] ?? primarySkill;
    tasks.push({
      id: "t3",
      label: `Practice 8 questions on ${getSkill(secondSkill)?.name ?? "that new skill"}`,
      kind: "practice",
      targetId: secondSkill,
      targetCount: 8,
      done: false,
    });
  }

  if (taskCount >= 4 && hasErrors) {
    tasks.push({ id: "t4", label: "Review 5 of your recent mistakes", kind: "review", targetId: "errors", targetCount: 5, done: false });
  } else if (taskCount >= 4) {
    tasks.push({ id: "t4", label: "Do a 10-question Mixed Practice round", kind: "practice", targetId: "mixed", targetCount: 10, done: false });
  }

  if (taskCount >= 5) {
    tasks.push({ id: "t5", label: "Complete 1 Case Gym mini case", kind: "case", targetId: "case-gym", done: false });
  }

  if (taskCount >= 6) {
    const thirdSkill = weakSkillIds[2] ?? primarySkill;
    tasks.push({
      id: "t6",
      label: `Practice 8 questions on ${getSkill(thirdSkill)?.name ?? "another skill"}`,
      kind: "practice",
      targetId: thirdSkill,
      targetCount: 8,
      done: false,
    });
  }

  return { date: todayIso(), minutesGoal: minutes, tasks };
}
