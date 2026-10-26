"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { Plus, Minus, Maximize2 } from "lucide-react";
import { domains, traverse, relationLabels } from "@/lib/graph";
import type { Dependency } from "@/lib/types";
import {
  visualTopics as topics,
  visualById as byId,
  centers,
} from "@/lib/graph-visuals";
type Camera = { x: number; y: number; w: number; h: number };
const overview = { x: -5, y: 0, w: 1220, h: 970 };
export default function GraphCanvas({
  selected,
  hovered,
  onHover,
  edges,
  visibleIds,
  onSelect,
  onEdge,
  trace,
  diagnosticIds,
}: {
  selected: string | null;
  hovered: string | null;
  onHover: (id: string | null) => void;
  edges: Dependency[];
  visibleIds: Set<string>;
  onSelect: (id: string) => void;
  onEdge: (e: Dependency) => void;
  trace: "both" | "in" | "out";
  diagnosticIds?: string[];
}) {
  const [camera, setCamera] = useState<Camera>(overview),
    [allLabels, setAllLabels] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const current = useRef(camera);
  const frame = useRef(0);
  const drag = useRef<{ x: number; y: number; camera: Camera } | null>(null);
  const moved = useRef(false);
  const animate = useCallback((target: Camera) => {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      setCamera(target);
      return;
    }
    const start = current.current,
      t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 650),
        e = 1 - (1 - p) ** 3;
      const c = {
        x: start.x + (target.x - start.x) * e,
        y: start.y + (target.y - start.y) * e,
        w: start.w + (target.w - start.w) * e,
        h: start.h + (target.h - start.h) * e,
      };
      current.current = c;
      setCamera(c);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);
  useEffect(() => {
    if (!selected) {
      animate(overview);
      return;
    }
    const ids = diagnosticIds?.length
      ? diagnosticIds
      : [
          selected,
          ...(trace !== "out" ? traverse(selected, "in", edges) : []),
          ...(trace !== "in" ? traverse(selected, "out", edges) : []),
        ];
    const nodes = ids.map((id) => byId[id]).filter(Boolean);
    const xs = nodes.map((t) => t.x),
      ys = nodes.map((t) => t.y);
    const w = Math.max(620, Math.max(...xs) - Math.min(...xs) + 230),
      h = Math.max(650, Math.max(...ys) - Math.min(...ys) + 220);
    animate({
      x: (Math.min(...xs) + Math.max(...xs) - w) / 2,
      y: (Math.min(...ys) + Math.max(...ys) - h) / 2,
      w,
      h,
    });
  }, [selected, diagnosticIds, edges, trace, animate]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const ancestors = new Set(selected ? traverse(selected, "in", edges) : []),
    descendants = new Set(selected ? traverse(selected, "out", edges) : []);
  const related = new Set([
    selected,
    ...(trace !== "out" ? ancestors : []),
    ...(trace !== "in" ? descendants : []),
  ]);
  const active = (id: string) =>
    diagnosticIds ? diagnosticIds.includes(id) : !selected || related.has(id);
  function zoom(factor: number) {
    const c = current.current,
      w = Math.min(1800, Math.max(300, c.w * factor)),
      h = (c.h * w) / c.w;
    animate({ x: c.x + (c.w - w) / 2, y: c.y + (c.h - h) / 2, w, h });
  }
  return (
    <div className="graph-canvas">
      <div className="graph-top-caption">
        <span>
          {selected ? "LOCAL KNOWLEDGE NETWORK" : "THE MATHEMATICS LANDSCAPE"}
        </span>
        <span>四个领域 · 相互连接</span>
      </div>
      <svg
        id="learning-graph"
        ref={svg}
        viewBox={`${camera.x} ${camera.y} ${camera.w} ${camera.h}`}
        role="group"
        aria-label="数学知识关系地图；可按 Tab 选择节点和关系，也可使用右侧文本列表"
        onPointerDown={(e) => {
          moved.current = false;
          if ((e.target as Element).closest('[role="button"]')) return;
          cancelAnimationFrame(frame.current);
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            camera: current.current,
          };
          moved.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current || !svg.current) return;
          const d = drag.current;
          const scale = Math.max(
            d.camera.w / svg.current.clientWidth,
            d.camera.h / svg.current.clientHeight,
          );
          const dx = (e.clientX - d.x) * scale,
            dy = (e.clientY - d.y) * scale;
          if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
          const c = { ...d.camera, x: d.camera.x - dx, y: d.camera.y - dy };
          current.current = c;
          setCamera(c);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <defs>
          <filter id="node-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="9" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 1 1 L 8 5 L 1 9"
              fill="none"
              stroke="#ffc582"
              strokeWidth="1.2"
            />
          </marker>
          <pattern
            id="dots"
            width="35"
            height="35"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".65" fill="#273749" />
          </pattern>
        </defs>
        <rect
          x="-2000"
          y="-2000"
          width="5000"
          height="5000"
          fill="url(#dots)"
        />
        {!selected &&
          domains.map((domain) => {
            const members = topics.filter(
              (topic) => topic.domain === domain.id,
            );
            const cx =
              members.reduce((sum, topic) => sum + topic.x, 0) / members.length;
            const cy =
              members.reduce((sum, topic) => sum + topic.y, 0) / members.length;
            return (
              <ellipse
                key={domain.id}
                className="domain-atmosphere"
                cx={Number(cx.toFixed(2))}
                cy={Number(cy.toFixed(2))}
                rx={domain.id === "number_algebra" ? 240 : 185}
                ry={domain.id === "number_algebra" ? 400 : 270}
                fill={domain.color}
                opacity=".035"
              />
            );
          })}
        {!selected &&
          domains.map((domain) => (
            <g key={domain.id} aria-hidden="true">
              <ellipse
                cx={centers[domain.id][0]}
                cy={centers[domain.id][1]}
                rx="265"
                ry="195"
                fill="none"
                stroke={domain.color}
                strokeOpacity=".12"
                strokeDasharray="2 7"
              />
              <text
                x={centers[domain.id][0]}
                y={centers[domain.id][1] - 205}
                textAnchor="middle"
                fill={domain.color}
                fontSize="19"
                letterSpacing="3"
              >
                {domain.name_zh}
              </text>
            </g>
          ))}
        {edges
          .filter((e) => visibleIds.has(e.source) && visibleIds.has(e.target))
          .map((e) => {
            const a = byId[e.source],
              b = byId[e.target],
              isActive = active(e.source) && active(e.target);
            const d = `M ${a.x} ${a.y + 8} C ${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y - 15}`;
            return (
              <g
                key={e.id}
                role="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={`${a.name_zh} → ${b.name_zh}：${relationLabels[e.relation_type]}，为什么相连`}
                onClick={() => onEdge(e)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onEdge(e);
                  }
                }}
                className={`graph-edge ${isActive ? "is-active" : ""} relation-${e.relation_type}`}
                opacity={isActive ? (selected ? 0.92 : 0.55) : 0.065}
              >
                <path d={d} fill="none" stroke="transparent" strokeWidth="18" />
                <path
                  d={d}
                  fill="none"
                  stroke={
                    e.review_status === "candidate"
                      ? "#AE8DFF"
                      : selected && isActive
                        ? "#ffc582"
                        : domains.find((d) => d.id === a.domain)!.color
                  }
                  strokeWidth={
                    selected && isActive
                      ? e.relation_type === "hard_prerequisite"
                        ? 2.6
                        : 1.8
                      : 1.25
                  }
                  strokeDasharray={
                    e.relation_type === "supporting"
                      ? "6 5"
                      : e.relation_type === "application"
                        ? "2 5"
                        : undefined
                  }
                  markerEnd="url(#arrow)"
                />
              </g>
            );
          })}
        {topics
          .filter((t) => visibleIds.has(t.id))
          .map((t) => {
            const chosen = t.id === selected,
              isActive = active(t.id),
              color = domains.find((d) => d.id === t.domain)!.color,
              label =
                chosen ||
                hovered === t.id ||
                allLabels ||
                camera.w < 850 ||
                t.importance === 2 ||
                (!!selected && isActive);
            return (
              <g
                key={t.id}
                role="button"
                tabIndex={0}
                aria-label={`${t.name_zh}，${t.grade}年级，查看知识详情`}
                aria-pressed={chosen}
                className="graph-node"
                opacity={
                  chosen || !selected || hovered === t.id
                    ? 1
                    : isActive
                      ? edges.some(
                          (e) =>
                            (e.source === t.id && e.target === selected) ||
                            (e.target === t.id && e.source === selected),
                        )
                        ? 0.9
                        : 0.7
                      : 0.17
                }
                onClick={() => {
                  if (!moved.current) onSelect(t.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(t.id);
                  }
                }}
                onPointerEnter={() => onHover(t.id)}
                onPointerLeave={() => onHover(null)}
              >
                <title>{`${t.name_zh} · ${t.grade} 年级`}</title>
                <circle cx={t.x} cy={t.y} r="23" fill="transparent" />
                {chosen && (
                  <>
                    <circle
                      cx={t.x}
                      cy={t.y}
                      r="36"
                      fill={color}
                      opacity=".12"
                    />
                    <circle
                      cx={t.x}
                      cy={t.y}
                      r="26"
                      fill="none"
                      stroke={color}
                      strokeWidth="1"
                    />
                  </>
                )}
                <circle
                  cx={t.x}
                  cy={t.y}
                  r={chosen ? 19 : t.importance === 2 ? 12 : 8}
                  filter="url(#node-glow)"
                  fill={color}
                  stroke="#080d14"
                  strokeWidth="1"
                />
                {label && (
                  <text
                    x={t.x}
                    y={t.y + (chosen ? 48 : 29)}
                    textAnchor="middle"
                    fill={chosen ? "#fff5dd" : "#c5d4e4"}
                    fontFamily="Arial, sans-serif"
                    fontWeight={chosen ? 600 : 400}
                    fontSize={chosen ? 23 : 16}
                    paintOrder="stroke"
                    stroke="#080d14"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  >
                    {t.name_zh}
                  </text>
                )}
              </g>
            );
          })}
      </svg>
      {!visibleIds.size && (
        <div className="graph-empty">
          <h3>这个范围内还没有知识点</h3>
          <p>调整筛选条件，查看其他知识范围。</p>
        </div>
      )}
      <div className="graph-controls">
        <button aria-label="放大地图" onClick={() => zoom(0.8)}>
          <Plus size={17} />
        </button>
        <button aria-label="缩小地图" onClick={() => zoom(1.25)}>
          <Minus size={17} />
        </button>
        <button aria-label="显示全图" onClick={() => animate(overview)}>
          <Maximize2 size={16} />
        </button>
        <button
          className="label-toggle"
          aria-pressed={allLabels}
          onClick={() => setAllLabels((v) => !v)}
        >
          标签
        </button>
      </div>
      <div className="graph-bottom-caption">
        <span>拖动探索 · 点击节点或连线</span>
        <span>{visibleIds.size} 个知识点</span>
      </div>
    </div>
  );
}
