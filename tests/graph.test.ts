import test from "node:test";
import assert from "node:assert/strict";
import {
  topics,
  dependencies,
  getPrerequisites,
  getAncestors,
  getDescendants,
  shortestLearningPath,
  eligible,
  advanceDiagnosis,
  diagnosticTraversal,
  reviewCandidates,
} from "../lib/graph";
test("dataset has meaningful connected topics and explainable edges", () => {
  assert.equal(topics.length, 36);
  assert(dependencies.every((e) => e.reason.trim().length > 0));
  assert.equal(
    dependencies.filter((e) => e.review_status === "candidate").length,
    1,
  );
});
test("factorization supports a solution method, not all quadratic equations", () => {
  assert(
    !getPrerequisites("quadratic-equation", true).some(
      (e) => e.source === "factorization",
    ),
  );
  assert(
    getPrerequisites("quadratic-equation").some(
      (e) => e.source === "factorization" && e.relation_type === "supporting",
    ),
  );
  assert(getAncestors("quadratic-function").includes("polynomial"));
  assert(!getAncestors("quadratic-function").includes("factorization"));
});
test("directed paths are not reversed", () => {
  assert.deepEqual(
    shortestLearningPath("factorization", "quadratic-function"),
    ["factorization", "quadratic-equation", "quadratic-function"],
  );
  assert.deepEqual(
    shortestLearningPath("quadratic-function", "factorization"),
    [],
  );
  assert(getDescendants("function").includes("quadratic-function"));
});
test("candidate policy and strict reviewed mode do not leak drafts", () => {
  const e = dependencies.find((e) => e.review_status === "candidate")!;
  assert(!eligible(e));
  assert(eligible(e, true));
  assert(!eligible(e, true, true));
  assert.equal(dependencies.filter((e) => eligible(e, false, true)).length, 0);
});
test("adaptive self-check traces uncertain equations to factorization then stops at known base", () => {
  let state = { queue: diagnosticTraversal("quadratic-function"), answers: {} };
  for (const id of ["function", "function-graph"])
    state = advanceDiagnosis(state.queue, state.answers, id, "yes");
  state = advanceDiagnosis(
    state.queue,
    state.answers,
    "quadratic-equation",
    "unsure",
  );
  assert.equal(state.queue[0], "factorization");
  state = advanceDiagnosis(state.queue, state.answers, "factorization", "no");
  assert.equal(state.queue[0], "multiplication");
  while (state.queue.length)
    state = advanceDiagnosis(state.queue, state.answers, state.queue[0], "yes");
  assert.deepEqual(reviewCandidates(state.answers), ["factorization"]);
});
test("all-known self-check makes no missing-prerequisite claim", () => {
  let state = { queue: diagnosticTraversal("quadratic-function"), answers: {} };
  while (state.queue.length)
    state = advanceDiagnosis(state.queue, state.answers, state.queue[0], "yes");
  assert.deepEqual(reviewCandidates(state.answers), []);
});
