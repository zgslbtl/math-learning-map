"use client";
import { useState, useEffect } from "react";
import { byId, domains } from "./graph";
import type { Mode, RelationType } from "./types";
export function useExplorer(initialId?: string) {
  const [selectedNode, setSelectedNode] = useState<string | null>(
      initialId || null,
    ),
    [hoveredNode, setHoveredNode] = useState<string | null>(null),
    [focusedPath, setFocusedPath] = useState<"both" | "in" | "out">("both"),
    [activeDomains, setActiveDomains] = useState(domains.map((d) => d.id)),
    [activeGrades, setActiveGrades] = useState([7, 8, 9]),
    [mode, setMode] = useState<Mode>("student"),
    [searchState, setSearchState] = useState(""),
    [candidate, setCandidate] = useState(false),
    [strict, setStrict] = useState(false),
    [relations, setRelations] = useState<RelationType[]>([
      "hard_prerequisite",
      "supporting",
      "application",
    ]);
  useEffect(() => {
    const sync = () => {
      const p = new URLSearchParams(location.search);
      setMode(p.get("mode") === "teacher" ? "teacher" : "student");
      const id = location.pathname.startsWith("/concept/")
        ? location.pathname.split("/")[2]
        : p.get("topic");
      setSelectedNode(id && byId[id] ? id : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    document.title = selectedNode
      ? `${byId[selectedNode].name_zh}｜Math Learning Map`
      : "探索数学知识地图｜Math Learning Map";
  }, [selectedNode]);
  function select(id: string | null) {
    setSelectedNode(id);
    setSearchState("");
    setFocusedPath("both");
    if (id) {
      setActiveDomains((v) => [...new Set([...v, byId[id].domain])]);
      setActiveGrades((v) => [...new Set([...v, byId[id].grade])]);
    }
    const url = id ? `/concept/${id}` : "/map";
    history.pushState(
      null,
      "",
      url + (mode === "teacher" ? "?mode=teacher" : ""),
    );
  }
  function switchMode(m: Mode) {
    setMode(m);
    if (m === "student") setCandidate(false);
    const u = new URL(location.href);
    if (m === "teacher") u.searchParams.set("mode", m);
    else u.searchParams.delete("mode");
    history.replaceState(null, "", u);
  }
  return {
    selectedNode,
    hoveredNode,
    setHoveredNode,
    focusedPath,
    setFocusedPath,
    activeDomains,
    setActiveDomains,
    activeGrades,
    setActiveGrades,
    mode,
    switchMode,
    searchState,
    setSearchState,
    candidate,
    setCandidate,
    strict,
    setStrict,
    relations,
    setRelations,
    select,
  };
}
export type ExplorerState = ReturnType<typeof useExplorer>;
