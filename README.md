# Tex W. — Talent Intelligence Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Tex W. scores and qualifies expert profiles against mission requirements. Given a CV or profile description, Tex extracts skills, assesses seniority, computes a mission fit score, identifies strengths and risks, and generates an anonymized skill card draft ready for client presentation.

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `tex` |
| **Role (FR)** | Responsable Intelligence Talent |
| **Role (EN)** | Talent Intelligence Lead |
| **Human review** | Not required by default |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock |

---

## Input

```typescript
interface TexInput {
  profileDescription: string;  // Required — CV or profile (10–8000 chars)
  missionContext?: string;      // Mission to assess fit against
  seniority?: string;           // Declared seniority level
  domains?: string[];           // Technical/functional domains
  skills?: string[];            // Declared skills
}
```

## Output

```typescript
interface TexOutput {
  talentSummary: string;
  extractedSkills: string[];
  seniorityAssessment: string;
  availabilityAssessment: string;
  missionFitScore: number;            // 0–100
  strengths: string[];
  risks: string[];
  anonymizedSkillCardDraft: string;   // Ready for client presentation
  recommendation: string;
  confidenceScore: number;            // 0–100
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `analyze_talent_profile` | Full profile analysis and skill extraction |
| `compare_talent_to_mission` | Mission fit score with gap analysis |
| `draft_anonymized_skill_card` | Client-ready anonymized skill card |
| `summarize_talent_strengths` | Top strengths narrative |
| `identify_talent_risks` | Risk flags for this profile |

---

## API (MissionOS Platform)

```bash
POST /api/agents/tex
{
  "input": {
    "profileDescription": "10 ans en data engineering, spécialiste Spark et dbt...",
    "missionContext": "Mission RAG pipeline, stack Python + LangChain",
    "seniority": "senior"
  }
}
```

**Response**
```json
{
  "agentKey": "tex",
  "output": {
    "missionFitScore": 87,
    "extractedSkills": ["Apache Spark", "dbt", "Python", "SQL"],
    "strengths": ["Expérience prouvée sur des architectures similaires", "..."],
    "risks": ["Pas d'expérience LangChain déclarée", "..."],
    "anonymizedSkillCardDraft": "Expert Data Engineering — 10 ans d'expérience...",
    "confidenceScore": 85
  },
  "requiresHumanReview": false
}
```

---

## Repository scope

This public repository documents an agent interface in the MissionOS ecosystem. The proprietary implementation and platform runtime are not distributed here. API examples describe the platform contract, not a standalone hosted service or a verified performance benchmark.

Scores are indicative, not validated measures of human ability. Do not use them as the sole basis for recruitment or other decisions affecting individuals. Review evidence, uncertainty, data protection and fairness with a qualified human decision-maker.

Related documentation: [Oppdrag.tech GitHub profile](https://github.com/ForOppdrag) · [Company website](https://oppdrag.tech/).

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
Contact **team@oppdrag.tech** to access the MissionOS platform.
