"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
const steps = [
  ["factorization", "因式分解", 110, 100],
  ["quadratic-equation", "一元二次方程", 270, 210],
  ["function", "函数概念", 440, 90],
  ["linear-function", "一次函数", 580, 200],
  ["quadratic-function", "二次函数", 405, 355],
] as const;
export default function StoryGraph() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 },
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className={`story-graph ${visible ? "revealed" : ""}`}>
      <svg viewBox="0 0 720 450" aria-label="二次函数的前置关系示意">
        <defs>
          <marker
            id="story-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="#b76d36" />
          </marker>
        </defs>
        {[
          [0, 1],
          [1, 4],
          [2, 3],
          [2, 4],
          [3, 4],
        ].map(([a, b], i) => (
          <path
            key={i}
            className="story-line"
            style={{ animationDelay: `${i * 0.18}s` }}
            d={`M ${steps[a][2]} ${steps[a][3]} Q ${steps[a][2]} ${steps[b][3] - 60} ${steps[b][2]} ${steps[b][3] - 16}`}
            fill="none"
            stroke="#b76d36"
            strokeWidth="1.2"
            strokeDasharray={a === 0 || a === 3 ? "5 5" : undefined}
            markerEnd="url(#story-arrow)"
          />
        ))}
        {steps.map(([id, label, x, y], i) => (
          <Link key={id} href={`/map?focus=${id}&path=in`}>
            <g
              className="story-node"
              style={{ animationDelay: `${(4 - i) * 0.16}s` }}
            >
              <circle
                cx={x}
                cy={y}
                r={i === 4 ? 22 : 7}
                fill={i === 4 ? "#b76d36" : "#f5f3ee"}
                stroke="#b76d36"
              />
              <circle
                cx={x}
                cy={y}
                r={i === 4 ? 34 : 12}
                fill="none"
                stroke="#b76d36"
                opacity=".15"
              />
              <text
                x={x}
                y={y + (i === 4 ? 60 : 34)}
                textAnchor="middle"
                fontSize={i === 4 ? 24 : 17}
                fill="#333"
              >
                {label}
              </text>
            </g>
          </Link>
        ))}
      </svg>
      <span className="figure-caption">
        FIG. 01 — 从一个问题，找到知识的来路。
        <br />
        实线：核心前置　虚线：支持知识
      </span>
    </div>
  );
}
