import { MultiDirectedGraph } from "graphology";
import topicData from "@/data/topics.json";
import edgeData from "@/data/dependencies.json";
import clusters from "@/data/clusters.json";
import type { Topic, Dependency } from "./types";
export const topics = topicData as Topic[];
export const dependencies = edgeData as Dependency[];
const glowColors = ["#FFA65E", "#65C8FF", "#59D2AC", "#AE8DFF"];
export const domains = clusters.map((domain, index) => ({
  ...domain,
  color: glowColors[index],
}));
export const byId = Object.fromEntries(topics.map((t) => [t.id, t]));
export const graph = new MultiDirectedGraph();
topics.forEach((t) => graph.addNode(t.id, { ...t }));
dependencies.forEach((e) =>
  graph.addDirectedEdgeWithKey(e.id, e.source, e.target, { ...e }),
);
export const relationLabels = {
  hard_prerequisite: "核心前置",
  supporting: "支持知识",
  application: "应用延伸",
};
export const statusLabels = {
  "demo-draft": "开放修订",
  candidate: "待讨论关系",
  "researcher-reviewed": "研究者已审核",
  "teacher-reviewed": "教师已审核",
  verified: "已验证",
};
export function eligible(e: Dependency, candidates = false, strict = false) {
  return (
    (candidates || e.review_status !== "candidate") &&
    (!strict ||
      ["researcher-reviewed", "teacher-reviewed", "verified"].includes(
        e.review_status,
      ))
  );
}
export function getPrerequisites(id: string, coreOnly = false) {
  return dependencies.filter(
    (e) =>
      e.target === id &&
      eligible(e) &&
      (!coreOnly || e.relation_type === "hard_prerequisite"),
  );
}
export function traverse(
  id: string,
  direction: "in" | "out",
  edges = dependencies.filter((e) => eligible(e)),
  coreOnly = false,
): string[] {
  const seen = new Set<string>([id]);
  const queue = [id];
  while (queue.length) {
    const n = queue.shift()!;
    for (const e of edges) {
      if (coreOnly && e.relation_type !== "hard_prerequisite") continue;
      const next = direction === "in" ? e.source : e.target;
      if ((direction === "in" ? e.target : e.source) === n && !seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  seen.delete(id);
  return [...seen];
}
export const getAncestors = (id: string) =>
  traverse(
    id,
    "in",
    dependencies.filter((e) => eligible(e)),
    true,
  );
export const getDescendants = (id: string) =>
  traverse(
    id,
    "out",
    dependencies.filter((e) => eligible(e)),
    true,
  );
export const getNeighbors = (id: string) => graph.neighbors(id);
export const filterByGrade = (grades: number[]) =>
  topics.filter((t) => grades.includes(t.grade));
export const filterByDomain = (ids: string[]) =>
  topics.filter((t) => ids.includes(t.domain));
export function shortestLearningPath(
  a: string,
  b: string,
  edges = dependencies.filter((e) => eligible(e)),
): string[] {
  const queue = [[a]],
    seen = new Set([a]);
  while (queue.length) {
    const p = queue.shift()!;
    if (p.at(-1) === b) return p;
    for (const e of edges.filter((e) => e.source === p.at(-1))) {
      if (!seen.has(e.target)) {
        seen.add(e.target);
        queue.push([...p, e.target]);
      }
    }
  }
  return [];
}
// The chosen method may have supporting prerequisites: include factorization only
// for the explicitly selected factorization solution method, never as universal necessity.
export function diagnosticTraversal(id: string): string[] {
  const core = getPrerequisites(id, true).map((e) => e.source);
  if (id === "quadratic-equation") core.unshift("factorization");
  return [...new Set(core)];
}
export type Answer = "yes" | "unsure" | "no";
export function advanceDiagnosis(
  queue: string[],
  answers: Record<string, Answer>,
  id: string,
  answer: Answer,
) {
  const nextAnswers = { ...answers, [id]: answer };
  const rest = queue.filter((n) => n !== id);
  const back =
    answer === "yes"
      ? []
      : diagnosticTraversal(id).filter(
          (n) => !nextAnswers[n] && !rest.includes(n),
        );
  return { queue: [...back, ...rest], answers: nextAnswers };
}
export function reviewCandidates(answers: Record<string, Answer>) {
  const missing = Object.keys(answers).filter((id) => answers[id] !== "yes");
  return missing.filter(
    (id) => !traverse(id, "in").some((a) => missing.includes(a)),
  );
}
