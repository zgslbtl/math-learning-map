"use client";
import { X, ArrowUpRight } from "lucide-react";
import { byId, domains, relationLabels, statusLabels } from "@/lib/graph";
import type { Dependency, Mode } from "@/lib/types";
import TeacherTools from "./TeacherTools";
export default function KnowledgeCard({
  id,
  mode,
  edges,
  onSelect,
  onEdge,
  onClose,
  onDiagnose,
  onTrace,
}: {
  id: string;
  mode: Mode;
  edges: Dependency[];
  onSelect: (id: string) => void;
  onEdge: (e: Dependency) => void;
  onClose: () => void;
  onDiagnose: () => void;
  onTrace: (v: "in" | "out" | "both") => void;
}) {
  const t = byId[id],
    domain = domains.find((d) => d.id === t.domain)!;
  const previous = edges.filter((e) => e.target === id),
    next = edges.filter((e) => e.source === id);
  return (
    <article className="knowledge-card">
      <div className="panel-overline">
        <span>CONCEPT / 知识档案</span>
        <button onClick={onClose} aria-label="关闭知识详情">
          <X size={18} />
        </button>
      </div>
      <div className="knowledge-heading">
        <div className="concept-tags">
          <span style={{ color: domain.color }}>● {domain.name_zh}</span>
          <span>{t.grade} 年级 · 示意</span>
        </div>
        <h1>{t.name_zh}</h1>
        <p className="concept-english">{t.name_en}</p>
        <p>{t.description}</p>
        <span className="draft-label">{statusLabels[t.review_status]}</span>
      </div>
      <div className="relation-section">
        <h3>
          <span>↳</span> 你需要先会 <small>BUILDS ON</small>
        </h3>
        {previous.length ? (
          previous.map((e) => (
            <div className="relation-row" key={e.id}>
              <button onClick={() => onSelect(e.source)}>
                {byId[e.source].name_zh}
                <small>{relationLabels[e.relation_type]}</small>
              </button>
              <button
                className="why-button"
                onClick={() => onEdge(e)}
                aria-label={`为什么 ${byId[e.source].name_zh} 与 ${t.name_zh} 相连`}
              >
                为什么 ↗
              </button>
            </div>
          ))
        ) : (
          <p className="muted">当前范围未收录前置关系；不代表没有前置知识。</p>
        )}
      </div>
      <div className="relation-section">
        <h3>
          <span>↗</span> 学会以后 <small>LEADS TO</small>
        </h3>
        {next.length ? (
          next.map((e) => (
            <div className="relation-row" key={e.id}>
              <button onClick={() => onSelect(e.target)}>
                {byId[e.target].name_zh}
                <small>{relationLabels[e.relation_type]}</small>
              </button>
              <button
                className="why-button"
                onClick={() => onEdge(e)}
                aria-label={`为什么通向 ${byId[e.target].name_zh}`}
              >
                为什么 ↗
              </button>
            </div>
          ))
        ) : (
          <p className="muted">更多延伸关系，正在等待共同补充。</p>
        )}
      </div>
      <section className="mastery-section">
        <h3>
          怎样算掌握？ <small>MASTERY EVIDENCE</small>
        </h3>
        <ul>
          {t.mastery_evidence.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <details className="quick-check">
          <summary>
            快速检查 <span>＋</span>
          </summary>
          {t.assessment_prompts.map((p) => (
            <div key={p.question}>
              <p>{p.question}</p>
              <details>
                <summary>查看参考答案</summary>
                <p>{p.answer}</p>
              </details>
            </div>
          ))}
        </details>
      </section>
      {mode === "student" ? (
        <div className="diagnose-cta">
          <p>感觉还有些地方不太清楚？</p>
          <button className="button dark" onClick={onDiagnose}>
            我学不会这个 <ArrowUpRight size={18} />
          </button>
          <small>沿着前置关系，找一个复习起点。</small>
        </div>
      ) : (
        <>
          <section className="teacher-details">
            <h3>
              常见误区 <small>MISCONCEPTION</small>
            </h3>
            {t.common_misconceptions.map((m) => (
              <p key={m}>{m}</p>
            ))}
            <h3>
              课程与审核 <small>PROVENANCE</small>
            </h3>
            <dl className="metadata">
              <dt>课程位置</dt>
              <dd>
                {t.grade} 年级，第 {t.semester} 学期（演示安排）
              </dd>
              <dt>课程对齐</dt>
              <dd>
                2022 版课程标准 · {domain.name_zh}；领域级候选，待逐条对齐
              </dd>
              <dt>审核</dt>
              <dd>{statusLabels[t.review_status]}</dd>
              <dt>审核人</dt>
              <dd>
                {t.reviewed_by.length
                  ? t.reviewed_by.join("、")
                  : "尚无人工审核记录"}
              </dd>
              <dt>内容来源</dt>
              <dd>original-demo-2026 · 原创辅助生成</dd>
              <dt>版本</dt>
              <dd>
                {t.version} / {t.updated_at}
              </dd>
            </dl>
          </section>
          <TeacherTools id={id} edges={edges} onTrace={onTrace} />
        </>
      )}
    </article>
  );
}
