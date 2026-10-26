"use client";
import { useMemo, useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, ArrowLeft } from "lucide-react";
import { Brand } from "./Brand";
import { topics, dependencies, byId, eligible, domains } from "@/lib/graph";
import { useExplorer } from "@/lib/useExplorer";
import type { Dependency } from "@/lib/types";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import GraphCanvas from "./GraphCanvas";
import KnowledgeCard from "./KnowledgeCard";
import TeacherConceptPanel from "./TeacherConceptPanel";
import RelationshipCard from "./RelationshipCard";
import DiagnosisFlow from "./DiagnosisFlow";
export default function GraphExplorer({ initialId }: { initialId?: string }) {
  const s = useExplorer(initialId);
  const router = useRouter();
  const panelRef = useRef<HTMLElement>(null);
  const [edge, setEdge] = useState<Dependency | null>(null),
    [diagnosis, setDiagnosis] = useState<string | null>(null),
    [diagnosticIds, setDiagnosticIds] = useState<string[] | undefined>(),
    [filtersOpen, setFiltersOpen] = useState(false),
    [mobileMap, setMobileMap] = useState(false),
    [arriving, setArriving] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("math-map-entering") !== "1") return;
    sessionStorage.removeItem("math-map-entering");
    setArriving(true);
    const timer = window.setTimeout(() => setArriving(false), 800);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [s.selectedNode, edge, diagnosis, s.mode]);
  const edges = useMemo(
    () =>
      dependencies.filter(
        (e) =>
          eligible(e, s.mode === "teacher" && s.candidate, s.strict) &&
          s.relations.includes(e.relation_type),
      ),
    [s.mode, s.candidate, s.strict, s.relations],
  );
  const visibleIds = useMemo(
    () =>
      new Set(
        topics
          .filter(
            (t) =>
              s.activeDomains.includes(t.domain) &&
              s.activeGrades.includes(t.grade) &&
              (!s.strict ||
                [
                  "verified",
                  "researcher-reviewed",
                  "teacher-reviewed",
                ].includes(t.review_status)),
          )
          .map((t) => t.id),
      ),
    [s.activeDomains, s.activeGrades, s.strict],
  );
  const contextualEdges = useMemo(
    () =>
      edges.filter((e) => visibleIds.has(e.source) && visibleIds.has(e.target)),
    [edges, visibleIds],
  );
  const narrow = useCallback(
    (ids: string[] | undefined) => setDiagnosticIds(ids),
    [],
  );
  function select(id: string | null) {
    s.select(id);
    setEdge(null);
    setDiagnosis(null);
    setDiagnosticIds(undefined);
  }
  function closeDiagnosis() {
    setDiagnosis(null);
    setDiagnosticIds(undefined);
  }
  const selected =
    s.selectedNode && visibleIds.has(s.selectedNode) ? s.selectedNode : null;
  return (
    <div
      className={`explorer ${s.mode === "teacher" ? "teacher-explorer" : ""} ${arriving ? "map-arriving" : ""}`}
    >
      <header className="explorer-header">
        <Brand />
        <Link href="/" className="back-home">
          <ArrowLeft size={14} /> 首页
        </Link>
        <div className="mode-toggle" aria-label="体验模式">
          <button
            aria-pressed={s.mode === "student"}
            onClick={() => {
              s.switchMode("student");
              closeDiagnosis();
              setEdge(null);
            }}
          >
            学生 <span>STUDENT</span>
          </button>
          <button
            aria-pressed={s.mode === "teacher"}
            onClick={() => {
              s.switchMode("teacher");
              closeDiagnosis();
              setEdge(null);
            }}
          >
            教师 <span>TEACHER</span>
          </button>
        </div>
      </header>
      <div className="explorer-toolbar">
        <div className="map-title">
          <b>数学知识地图</b>
          <small>MATH LEARNING MAP</small>
        </div>
        <SearchBar
          value={s.searchState}
          onChange={s.setSearchState}
          onSelect={select}
          strict={s.strict}
        />
        <button
          className="mobile-filter-button"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((v) => !v)}
        >
          <SlidersHorizontal size={18} /> 筛选
        </button>
        <Link href="/methodology" className="how-link">
          这张地图如何构建？ ↗
        </Link>
      </div>
      <main
        id="main"
        className={`explorer-body ${filtersOpen ? "filters-open" : ""}`}
      >
        <FilterPanel s={s} />
        <section
          className={`graph-area ${selected ? "has-selection" : ""} ${mobileMap ? "mobile-map-expanded" : ""}`}
          aria-label="知识地图"
        >
          <div className="map-breadcrumb">
            <button onClick={() => select(null)}>全部知识</button>
            {selected && (
              <>
                <span>/</span>
                <b>{byId[selected].name_zh}</b>
              </>
            )}
            <span className="map-stage-label">
              OPEN LAB 001 / KNOWLEDGE ATLAS
            </span>
          </div>
          {selected && (
            <div className="trace-tabs" aria-label="路径方向">
              {(
                [
                  ["both", "完整关系"],
                  ["in", "← 前置知识"],
                  ["out", "后续知识 →"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  aria-pressed={s.focusedPath === value}
                  onClick={() => s.setFocusedPath(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {selected && (
            <div className="mobile-learning-path">
              <span className="eyebrow">从这些知识出发 ↓</span>
              <div className="mobile-prerequisites">
                {contextualEdges
                  .filter((e) => e.target === selected)
                  .map((e) => (
                    <button key={e.id} onClick={() => select(e.source)}>
                      {byId[e.source].name_zh}
                      <small>
                        {e.relation_type === "hard_prerequisite"
                          ? "核心前置"
                          : "支持知识"}
                      </small>
                    </button>
                  ))}
              </div>
              <button
                className="mobile-current"
                onClick={() =>
                  document
                    .querySelector(".knowledge-heading")
                    ?.scrollIntoView({ block: "start" })
                }
              >
                ◎ {byId[selected].name_zh}
                <span>查看详情 ↓</span>
              </button>
              <button
                className="mobile-map-toggle"
                aria-expanded={mobileMap}
                onClick={() => setMobileMap((v) => !v)}
              >
                {mobileMap ? "收起关系地图 −" : "展开关系地图 ＋"}
              </button>
            </div>
          )}
          <GraphCanvas
            selected={selected}
            hovered={s.hoveredNode}
            onHover={s.setHoveredNode}
            edges={contextualEdges}
            visibleIds={visibleIds}
            onSelect={select}
            onEdge={setEdge}
            trace={s.focusedPath}
            diagnosticIds={diagnosticIds}
          />
          <div className="domain-legend">
            {domains.map((d) => (
              <span key={d.id}>
                <i style={{ background: d.color }} />
                {d.name_zh}
              </span>
            ))}
          </div>
          {selected && (
            <div className="focus-legend">
              <span>← 前置知识</span>
              <span>◎ 当前知识</span>
              <span>后续知识 →</span>
            </div>
          )}
        </section>
        <aside
          ref={panelRef}
          className="detail-panel"
          aria-label="知识详情"
          aria-live="polite"
        >
          {edge && contextualEdges.some((e) => e.id === edge.id) && (
            <RelationshipCard
              edge={edge}
              mode={s.mode}
              onClose={() => setEdge(null)}
              onSelect={select}
            />
          )}{" "}
          {diagnosis && selected ? (
            <DiagnosisFlow
              key={diagnosis}
              target={diagnosis}
              onClose={closeDiagnosis}
              onReview={select}
              onNarrow={narrow}
            />
          ) : selected && s.mode === "teacher" ? (
            <TeacherConceptPanel
              key={selected}
              id={selected}
              edges={contextualEdges}
              onSelect={select}
              onEdge={setEdge}
              onClose={() => select(null)}
              onTrace={s.setFocusedPath}
            />
          ) : selected ? (
            <KnowledgeCard
              key={selected}
              id={selected}
              mode={s.mode}
              edges={contextualEdges}
              onSelect={select}
              onEdge={setEdge}
              onClose={() => select(null)}
              onDiagnose={() => {
                setEdge(null);
                router.push(`/diagnose?node=${selected}`);
              }}
              onTrace={s.setFocusedPath}
            />
          ) : (
            <div className="empty-detail">
              <span className="eyebrow">EVERY CONCEPT HAS A STORY</span>
              <div className="empty-illustration">
                <span>○</span>
                <span>—</span>
                <span>●</span>
                <span>↗</span>
              </div>
              <h2>你想从哪里开始？</h2>
              <p>
                搜索一个正在学的知识点，
                <br />
                或点击地图中的任意节点。
              </p>
              <div className="suggestions">
                {["quadratic-function", "pythagoras", "probability"].map(
                  (id) => (
                    <button key={id} onClick={() => select(id)}>
                      {byId[id].name_zh}
                      <span>↗</span>
                    </button>
                  ),
                )}
              </div>
              <div className="reading-guide">
                <span className="eyebrow">HOW TO READ THE MAP</span>
                <p>
                  每一个点，是一个知识。
                  <br />
                  每一条线，都有连接的理由。
                </p>
                <p>
                  实线：核心前置
                  <br />
                  虚线：支持知识
                  <br />
                  点线：应用延伸
                </p>
              </div>
            </div>
          )}
        </aside>
      </main>
      <div className="explorer-status">
        <span>
          OPEN LAB 001 <b>·</b> 36 TOPICS / 47 CONNECTIONS
        </span>
        <Link href="/contribute">发现值得修改的地方？ 参与共建 ↗</Link>
      </div>
    </div>
  );
}
