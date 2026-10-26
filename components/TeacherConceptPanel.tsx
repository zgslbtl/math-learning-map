"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { byId, domains, relationLabels } from "@/lib/graph";
import type { Dependency } from "@/lib/types";
import TeacherTools from "./TeacherTools";
export default function TeacherConceptPanel({
  id,
  edges,
  onSelect,
  onEdge,
  onClose,
  onTrace,
}: {
  id: string;
  edges: Dependency[];
  onSelect: (id: string) => void;
  onEdge: (edge: Dependency) => void;
  onClose: () => void;
  onTrace: (direction: "in" | "out" | "both") => void;
}) {
  const topic = byId[id];
  const domain = domains.find((d) => d.id === topic.domain)!;
  const previous = edges.filter((e) => e.target === id),
    next = edges.filter((e) => e.source === id);
  return (
    <article className="teacher-panel">
      <div className="panel-overline">
        <span>TEACHING CONTEXT / 教师视角</span>
        <button onClick={onClose} aria-label="关闭知识详情">
          <X size={18} />
        </button>
      </div>
      <header>
        <span style={{ color: domain.color }}>● {domain.name_zh}</span>
        <h1>{topic.name_zh}</h1>
        <p className="concept-english">{topic.name_en}</p>
        <p>{topic.description}</p>
        <button className="button dark" onClick={() => onTrace("in")}>
          查看局部路径 →
        </button>
      </header>
      <div className="teacher-grid">
        <section>
          <h3>
            <small>01</small>课程位置
          </h3>
          <p>
            {topic.grade} 年级 · 第 {topic.semester} 学期
          </p>
          <p className="muted">项目建议学习位置；教材编排可能不同。</p>
          <h4>学习目标</h4>
          {topic.learning_objectives.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </section>
        <section>
          <h3>
            <small>02</small>前置知识
          </h3>
          {previous.map((e) => (
            <button
              className="teacher-relation"
              key={e.id}
              onClick={() => onSelect(e.source)}
            >
              <span>{byId[e.source].name_zh}</span>
              <small>{relationLabels[e.relation_type]}</small>
            </button>
          ))}
          {!previous.length && <p>当前范围没有收录前置关系。</p>}
        </section>
        <section>
          <h3>
            <small>03</small>后续应用
          </h3>
          {next.map((e) => (
            <button
              className="teacher-relation"
              key={e.id}
              onClick={() => onSelect(e.target)}
            >
              <span>{byId[e.target].name_zh}</span>
              <small>{relationLabels[e.relation_type]}</small>
            </button>
          ))}
          {!next.length && <p>当前范围没有收录后续关系。</p>}
        </section>
        <section className="wide">
          <h3>
            <small>04</small>依赖关系说明
          </h3>
          {previous.map((e) => (
            <button
              className="teacher-reason"
              key={e.id}
              onClick={() => onEdge(e)}
            >
              <b>
                {byId[e.source].name_zh} → {topic.name_zh} ↗
              </b>
              <p>{e.reason}</p>
            </button>
          ))}
        </section>
        <section>
          <h3>
            <small>05</small>掌握证据
          </h3>
          <ul>
            {topic.mastery_evidence.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>
            <small>06</small>常见误区与辨析
          </h3>
          <ul>
            {topic.common_misconceptions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <details>
            <summary>课堂检查问题</summary>
            {topic.assessment_prompts.map((p) => (
              <div key={p.question}>
                <p>{p.question}</p>
                <details>
                  <summary>参考答案</summary>
                  <p>{p.answer}</p>
                </details>
              </div>
            ))}
          </details>
        </section>
        <section className="wide">
          <h3>
            <small>07</small>教材与资源来源
          </h3>
          <p>
            本项目原创整理；课程领域参照《义务教育数学课程标准（2022年版）》。尚未建立具体教材页码对照。
          </p>
          <Link className="text-link" href="/methodology">
            查看构建方法与来源记录 ↗
          </Link>
        </section>
      </div>
      <TeacherTools id={id} edges={edges} onTrace={onTrace} />
    </article>
  );
}
