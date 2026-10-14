export type Mode = "student" | "teacher";
export type ReviewStatus =
  | "demo-draft"
  | "candidate"
  | "researcher-reviewed"
  | "teacher-reviewed"
  | "verified";
export type RelationType = "hard_prerequisite" | "supporting" | "application";
export interface Topic {
  id: string;
  name_zh: string;
  name_en: string;
  grade: number;
  semester: number;
  domain: string;
  cluster: string;
  description: string;
  learning_objectives: string[];
  mastery_evidence: string[];
  common_misconceptions: string[];
  assessment_prompts: { question: string; answer: string }[];
  difficulty: number;
  curriculum_refs: string[];
  source_refs: string[];
  review_status: ReviewStatus;
  reviewed_by: string[];
  version: string;
  updated_at: string;
  x: number;
  y: number;
  importance: number;
}
export interface Dependency {
  id: string;
  source: string;
  target: string;
  relation_type: RelationType;
  reason: string;
  evidence_basis: string;
  confidence: string;
  review_status: ReviewStatus;
  reviewed_by: string[];
  source_refs: string[];
  version: string;
}
