import type { MatchResponse } from "@/lib/api";

type SkillLists = Pick<MatchResponse, "matched_skills" | "missing_skills">;

const NO_SKILLS_IN_JOB =
  "This job description doesn't name any skills on Career Match's list.";

/** Every listed skill in the job is either matched or missing, so two empty lists mean the job named none. */
export function matchedSkillsEmptyText({ missing_skills }: SkillLists): string {
  return missing_skills.length > 0
    ? "None of this job's listed skills appear by name in your resume. If you describe one in other words, naming it may help."
    : NO_SKILLS_IN_JOB;
}

export function missingSkillsEmptyText({ matched_skills }: SkillLists): string {
  return matched_skills.length > 0
    ? "None. Your resume names every listed skill in this job."
    : NO_SKILLS_IN_JOB;
}
