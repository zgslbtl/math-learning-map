import fs from "node:fs";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import Ajv from "ajv";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const ts = read("data/topics.json"),
  es = read("data/dependencies.json"),
  m = read("data/manifest.json");
const ajv = new Ajv();
for (const [name, rows] of [
  ["topic", ts],
  ["dependency", es],
]) {
  const validate = ajv.compile(read(`schema/${name}.schema.json`));
  for (const row of rows)
    assert(validate(row), JSON.stringify(validate.errors));
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const row of rows)
    if (
      ["verified", "researcher-reviewed", "teacher-reviewed"].includes(
        row.review_status,
      )
    )
      assert(row.reviewed_by.length > 0, "Human review needs attribution");
}
const ids = new Set(ts.map((t) => t.id));
es.forEach((e) => {
  assert(ids.has(e.source) && ids.has(e.target));
  assert.notEqual(e.source, e.target);
});
const visiting = new Set(),
  done = new Set();
function visit(id) {
  assert(!visiting.has(id), "Core prerequisite cycle");
  if (done.has(id)) return;
  visiting.add(id);
  es.filter(
    (e) => e.source === id && e.relation_type === "hard_prerequisite",
  ).forEach((e) => visit(e.target));
  visiting.delete(id);
  done.add(id);
}
ts.forEach((t) => visit(t.id));
assert.equal(m.topics, ts.length);
assert.equal(m.dependencies, es.length);
for (const [f, hash] of Object.entries(m.files))
  assert.equal(
    crypto
      .createHash("sha256")
      .update(fs.readFileSync(`data/${f}`))
      .digest("hex"),
    hash,
  );
console.log(
  `Validated ${ts.length} topics, ${es.length} relationships, schemas, core DAG, reviews and checksums.`,
);
