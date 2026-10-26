"use client";
import { useState, useEffect } from "react";
import { X, ArrowRight, RotateCcw } from "lucide-react";
import {
  byId,
  diagnosticTraversal,
  advanceDiagnosis,
  reviewCandidates,
  shortestLearningPath,
} from "@/lib/graph";
import type { Answer } from "@/lib/graph";
export default function DiagnosisFlow({
  target,
  onClose,
  onReview,
  onNarrow,
}: {
  target: string;
  onClose: () => void;
  onReview: (id: string) => void;
  onNarrow: (ids: string[] | undefined) => void;
}) {
  const [state, setState] = useState({
    queue: diagnosticTraversal(target),
    answers: {} as Record<string, Answer>,
  });
  const [history, setHistory] = useState<(typeof state)[]>([]);
  const current = state.queue[0];
  const results = reviewCandidates(state.answers);
  const topic = current ? byId[current] : null;
  useEffect(() => {
    const focus = current || results[0] || target;
    onNarrow([
      ...new Set([target, focus, ...shortestLearningPath(focus, target)]),
    ]);
  }, [current, target, onNarrow]);
  function answer(a: Answer) {
    setHistory((h) => [...h, state]);
    setState((s) => advanceDiagnosis(s.queue, s.answers, current, a));
  }
  return (
    <div className="diagnosis-panel" aria-label="知识自查">
      <div className="panel-overline">
        <span>LEARNING CHECK / 知识自查</span>
        <button onClick={onClose} aria-label="退出自查">
          <X size={18} />
        </button>
      </div>
      <div className="diagnosis-heading">
        <span className="eyebrow">从 {byId[target].name_zh} 向前找</span>
        <h2>{current ? "这一块，你熟悉吗？" : "找到一个复习起点。"}</h2>
        <p>这是基于自我报告的学习提示，不是掌握程度测验。</p>
      </div>
      <div className="diagnosis-progress">
        {Object.entries(state.answers).map(([id, a]) => (
          <button
            key={id}
            onClick={() => {
              const index = Object.keys(state.answers).indexOf(id);
              setState(history[index]);
              setHistory(history.slice(0, index));
            }}
            aria-label={`修改 ${byId[id].name_zh} 的回答`}
          >
            {byId[id].name_zh} {a === "yes" ? "✓" : a === "unsure" ? "?" : "○"}
          </button>
        ))}
      </div>
      <div className="diagnosis-history-actions">
        <button
          disabled={!history.length}
          onClick={() => {
            setState(history[history.length - 1]);
            setHistory(history.slice(0, -1));
          }}
        >
          ← 上一步
        </button>
        <button
          onClick={() => {
            setState({ queue: diagnosticTraversal(target), answers: {} });
            setHistory([]);
          }}
        >
          重新开始
        </button>
      </div>
      {topic ? (
        <div className="diagnosis-question" key={current}>
          <span className="eyebrow">
            CHECK{" "}
            {String(Object.keys(state.answers).length + 1).padStart(2, "0")}
          </span>
          <h3>{topic.name_zh}</h3>
          <p>{topic.description}</p>
          {current === "factorization" && (
            <p className="notice">
              这里检查用因式分解解方程的路径；其他解法并不一定需要这一步。
            </p>
          )}
          <div className="quick-prompt">
            {topic.assessment_prompts[0].question}
            <details>
              <summary>看参考答案</summary>
              {topic.assessment_prompts[0].answer}
            </details>
          </div>
          <div className="answer-buttons">
            <button onClick={() => answer("yes")}>
              会 <span>✓</span>
            </button>
            <button onClick={() => answer("unsure")}>
              不确定 <span>?</span>
            </button>
            <button onClick={() => answer("no")}>
              不会 <span>↶</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="diagnosis-result">
          <span className="result-icon">↳</span>
          <h3>{results.length ? "你可能需要先检查：" : "前置自查已完成"}</h3>
          {results.length ? (
            results.map((id) => (
              <div className="review-result" key={id}>
                <h2>{byId[id].name_zh}</h2>
                <p>{byId[id].description}</p>
                <button className="button dark" onClick={() => onReview(id)}>
                  从这里开始复习 <ArrowRight size={17} />
                </button>
              </div>
            ))
          ) : (
            <p>
              你报告的前置知识均已掌握。可以返回当前知识点，尝试快速检查；若仍有困难，带着具体题目与老师讨论。
            </p>
          )}
          <button
            className="text-link"
            onClick={() => (
              setState({ queue: diagnosticTraversal(target), answers: {} }),
              setHistory([])
            )}
          >
            <RotateCcw size={14} /> 重新自查
          </button>
        </div>
      )}
    </div>
  );
}
