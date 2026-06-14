// ─── Tex W. — Talent Intelligence Lead ────────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag

export interface TexInput {
  /** Expert profile description or raw CV text (10–8000 chars) */
  profileDescription: string;
  /** Mission context to assess fit against */
  missionContext?: string;
  /** Declared seniority level */
  seniority?: string;
  /** Declared technical/functional domains */
  domains?: string[];
  /** Declared skills */
  skills?: string[];
}

export interface TexOutput {
  talentSummary: string;
  extractedSkills: string[];
  seniorityAssessment: string;
  availabilityAssessment: string;
  /** Mission alignment score: 0–100 */
  missionFitScore: number;
  strengths: string[];
  risks: string[];
  /** Anonymized skill card draft for client presentation */
  anonymizedSkillCardDraft: string;
  recommendation: string;
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  requiresHumanReview: boolean;
  error?: string;
}

export const TEX_TASK_TYPES = [
  "analyze_talent_profile",
  "compare_talent_to_mission",
  "draft_anonymized_skill_card",
  "summarize_talent_strengths",
  "identify_talent_risks",
] as const;

export type TexTaskType = (typeof TEX_TASK_TYPES)[number];
