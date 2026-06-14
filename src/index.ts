import type { TexInput, TexOutput, AgentContext, AgentResult, TexTaskType } from "./types";

export type { TexInput, TexOutput, AgentContext, AgentResult, TexTaskType };
export { TEX_TASK_TYPES } from "./types";

/**
 * Tex W. — Talent Intelligence Lead
 *
 * Scores and qualifies expert profiles against mission requirements.
 * Extracts skills, assesses seniority, computes mission fit score (0–100),
 * and generates an anonymized skill card draft for client presentation.
 *
 * Supports form mode, chat mode, and manual task mode.
 * Does not require human review by default.
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runTexAgent(
  _input: TexInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<TexOutput>> {
  throw new Error(
    "Tex W. requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runTexChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ conversationId: string; reply: string; requiresHumanReview: boolean }> {
  void params;
  throw new Error(
    "Tex W. chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runTexTask(params: {
  taskType: TexTaskType;
  instruction: string;
  input: TexInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<TexOutput>> {
  void params;
  throw new Error(
    "Tex W. task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
