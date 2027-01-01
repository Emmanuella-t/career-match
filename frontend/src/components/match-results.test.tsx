import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { MatchResults } from "@/components/match-results";
import type { MatchResponse } from "@/lib/api";

function render(overrides: Partial<MatchResponse>): string {
  const result: MatchResponse = {
    matcher: "Semantic Matcher v0.1",
    matcher_version: "0.1",
    overall_score: 83.7,
    semantic_score: 83.7,
    tfidf_score: null,
    skill_overlap_score: null,
    matched_skills: [],
    missing_skills: [],
    weak_or_negated_skills: [],
    disclaimer: "Not a hiring probability.",
    ...overrides,
  };
  return renderToStaticMarkup(<MatchResults result={result} />);
}

describe("MatchResults skill lists", () => {
  it("names each list for screen readers, not its empty message", () => {
    const html = render({ matched_skills: ["python"], missing_skills: ["linux"] });
    expect(html).toContain('aria-label="Matched skills"');
    expect(html).toContain('aria-label="Missing skills"');
    expect(html).not.toContain("appear by name");
  });

  it("says no listed skill is named when the job has some", () => {
    const html = render({ missing_skills: ["python", "docker"] });
    expect(html).toContain("appear by name in your resume");
  });

  it("does not claim a mismatch when the job names no listed skills", () => {
    const html = render({});
    expect(html).toContain("name any skills on Career Match");
    expect(html).not.toContain("appear by name");
  });

  it("explains that the lists don't change a semantic score", () => {
    const note = "compares the meaning of the whole texts";
    expect(render({})).toContain(note);
    expect(render({ tfidf_score: 50, skill_overlap_score: 40 })).not.toContain(note);
  });
});
