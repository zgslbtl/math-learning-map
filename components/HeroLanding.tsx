"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { dependencies, domains, eligible } from "@/lib/graph";

import { visualTopics as topics } from "@/lib/graph-visuals";

const featured = [
  {
    id: "quadratic-function",
    name: "二次函数",
    en: "Quadratic function",
    number: "01",
  },
  {
    id: "pythagoras",
    name: "勾股定理",
    en: "Pythagorean theorem",
    number: "02",
  },
  { id: "probability", name: "概率", en: "Probability", number: "03" },
];
const labels = new Set([
  "rational",
  "expression",
  "linear-function",
  "quadratic-function",
  "pythagoras",
  "probability",
  "statistics",
  "geometry-shapes",
]);
const domainColor = Object.fromEntries(
  domains.map((domain) => [domain.id, domain.color]),
);

function project(angle: number) {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  return Object.fromEntries(
    topics.map((topic, index) => {
      const x = (topic.x - 610) / 610;
      const y = (topic.y - 470) / 500;
      const z =
        Math.sin(index * 2.4 + topic.grade) * 0.42 +
        (topic.importance === 2 ? 0.2 : 0);
      const turnedX = x * cosine + z * sine;
      const turnedZ = z * cosine - x * sine;
      const perspective = 1 + turnedZ * 0.19;
      return [
        topic.id,
        {
          x: Math.round((450 + turnedX * 390 * perspective) * 100) / 100,
          y:
            Math.round((340 + (y * 335 + turnedZ * 48) * perspective) * 100) /
            100,
          z: Math.round(turnedZ * 1000) / 1000,
          scale: Math.round(perspective * 1000) / 1000,
        },
      ];
    }),
  ) as Record<string, { x: number; y: number; z: number; scale: number }>;
}

export default function HeroLanding() {
  const router = useRouter();
  const [angle, setAngle] = useState(-0.27);
  const [entering, setEntering] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const points = useMemo(() => project(angle), [angle]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || hovered || entering) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 38 && !document.hidden) {
        setAngle(
          (current) => current + Math.min(now - last || 38, 80) * 0.000035,
        );
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hovered, entering]);

  function enter(href: string, id = "overview") {
    if (entering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    setEntering(id);
    sessionStorage.setItem("math-map-entering", "1");
    window.setTimeout(() => router.push(href), 470);
  }

  const focus = entering && points[entering] ? points[entering] : null;
  return (
    <section
      className={`hero hero-atlas ${entering ? "hero-is-entering" : ""}`}
    >
      <div className="hero-topline">
        <span className="eyebrow">
          <i /> OPEN LAB #001
        </span>
        <span className="eyebrow">AN OPEN ATLAS OF MATHEMATICS</span>
      </div>
      <div className="hero-atlas-layout">
        <div className="hero-narrative">
          <div className="hero-kicker">
            POLYU EDUCATION DESIGN LAB <span> / 001</span>
          </div>
          <h1>
            初中数学，
            <br />
            其实是一张<span>网。</span>
          </h1>
          <p className="english-headline">Math is a network, not a list.</p>
          <p className="hero-description">
            从你正在学的知识出发，看见它的来路、去向，以及章节之外的联系。
          </p>
          <Link
            href="/map"
            className="button dark hero-main-cta"
            onClick={(event) => {
              event.preventDefault();
              enter("/map");
            }}
          >
            开始探索数学地图 <span>↗</span>
          </Link>
          <div className="hero-concept-links" aria-label="从一个知识点开始">
            <span className="eyebrow">从你正在学的开始 / START HERE</span>
            {featured.map((item) => (
              <Link
                key={item.id}
                href={`/map?focus=${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  enter(`/map?focus=${item.id}`, item.id);
                }}
              >
                <small>{item.number}</small>
                <span>{item.name}</span>
                <em>{item.en}</em>
                <b>↗</b>
              </Link>
            ))}
          </div>
        </div>
        <div className={`hero-network-stage ${entering ? "is-entering" : ""}`}>
          <div className="hero-stage-top">
            <span>FIG. 001 / THE KNOWLEDGE NETWORK</span>
            <span>36 NODES · 47 CONNECTIONS</span>
          </div>
          <div className="hero-stage-frame">
            <div className="hero-stage-orbit" aria-hidden="true" />
            <svg
              viewBox="0 0 900 700"
              role="img"
              aria-label="初中数学完整知识网络的立体概览，36 个知识点分布于四个领域"
              style={{
                transformOrigin: focus
                  ? `${(focus.x / 900) * 100}% ${(focus.y / 700) * 100}%`
                  : undefined,
              }}
            >
              <defs>
                <filter
                  id="hero-glow"
                  x="-200%"
                  y="-200%"
                  width="500%"
                  height="500%"
                >
                  <feGaussianBlur stdDeviation="7" />
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="hero-node-shade">
                  <stop offset="0" stopColor="#fff" stopOpacity=".72" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g aria-hidden="true" pointerEvents="none">
                {Array.from({ length: 90 }, (_, i) => (
                  <circle
                    key={i}
                    cx={(i * 173.17) % 900}
                    cy={(i * 97.73) % 700}
                    r={i % 7 === 0 ? 1.4 : 0.6}
                    fill={i % 3 === 0 ? "#ffc27e" : "#80b7df"}
                    opacity={0.08 + (i % 4) * 0.04}
                  />
                ))}
              </g>
              {dependencies
                .filter((edge) => eligible(edge))
                .map((edge) => {
                  const source = points[edge.source];
                  const target = points[edge.target];
                  if (!source || !target) return null;
                  const emphasized =
                    hovered &&
                    (edge.source === hovered || edge.target === hovered);
                  return (
                    <line
                      key={edge.id}
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={
                        emphasized
                          ? "#ffe2ac"
                          : domainColor[
                              topics.find((t) => t.id === edge.source)!.domain
                            ]
                      }
                      strokeWidth={
                        emphasized
                          ? 1.7
                          : edge.relation_type === "hard_prerequisite"
                            ? 1.2
                            : 0.85
                      }
                      strokeDasharray={
                        edge.relation_type === "supporting"
                          ? "4 5"
                          : edge.relation_type === "application"
                            ? "1 6"
                            : undefined
                      }
                      opacity={
                        emphasized
                          ? 0.86
                          : 0.29 + ((source.z + target.z + 2) / 4) * 0.25
                      }
                    />
                  );
                })}
              {topics.map((topic) => {
                const point = points[topic.id];
                const active = hovered === topic.id || entering === topic.id;
                const radius =
                  (topic.importance === 2 ? 11 : 6.5) * point.scale;
                return (
                  <g
                    key={topic.id}
                    className="hero-graph-node"
                    role="link"
                    tabIndex={0}
                    onFocus={() => setHovered(topic.id)}
                    onBlur={() => setHovered(null)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter")
                        enter(`/map?node=${topic.id}`, topic.id);
                    }}
                    aria-label={`${topic.name_zh} · 点击进入地图`}
                    onClick={() => enter(`/map?focus=${topic.id}`, topic.id)}
                    onMouseEnter={() => setHovered(topic.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={22}
                      fill="transparent"
                    />
                    {(topic.importance === 2 || active) && (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={radius * 3.5}
                        fill={domainColor[topic.domain]}
                        opacity={active ? 0.2 : 0.12}
                        filter="url(#hero-glow)"
                      />
                    )}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={radius}
                      filter="url(#hero-glow)"
                      fill={domainColor[topic.domain]}
                      stroke="#f7f4ec"
                      strokeWidth="2"
                      opacity={0.68 + (point.z + 1) * 0.13}
                    />
                    {(labels.has(topic.id) || active) && (
                      <text
                        x={point.x + 13}
                        y={point.y - 10}
                        fontSize={active ? 16 : 12}
                        fill="#e6eef7"
                        paintOrder="stroke"
                        stroke="#080d14"
                        strokeWidth="4"
                      >
                        {topic.name_zh}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="hero-stage-bottom">
            <span>
              点击节点，进入知识之间。
              <br />
              <small>四个领域，共同构成一张地图。</small>
            </span>
            <span className="hero-domain-key">
              {domains.map((domain) => (
                <i
                  key={domain.id}
                  title={domain.name_zh}
                  style={{ background: domain.color }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
      <div className="hero-ruler">
        <span>初中数学知识地图 / MATH LEARNING MAP</span>
        <span>开放探索 · 开放质疑 · 持续修订</span>
      </div>
    </section>
  );
}
