"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "./Brand";
import DiagnosisFlow from "./DiagnosisFlow";
import GraphCanvas from "./GraphCanvas";
import RelationshipCard from "./RelationshipCard";
import { byId, topics, dependencies, eligible } from "@/lib/graph";
import type { Dependency } from "@/lib/types";
const edges = dependencies.filter((e) => eligible(e));
const visible = new Set(topics.map((t) => t.id));
export default function DiagnosisWorkspace({ target }: { target: string }) {
  const router = useRouter();
  const [ids, setIds] = useState<string[] | undefined>();
  const [hovered, setHovered] = useState<string | null>(null);
  const [edge, setEdge] = useState<Dependency | null>(null);
  const narrow = useCallback((next: string[] | undefined) => setIds(next), []);
  return (
    <>
      <Header />
      <main id="main" className="diagnosis-workspace">
        <Link href={`/map?node=${target}`}>← 返回学习地图</Link>
        <h1>
          我学不会这个：<span>{byId[target].name_zh}</span>
        </h1>
        <div className="diagnosis-layout">
          <DiagnosisFlow
            target={target}
            onClose={() => router.push(`/map?node=${target}`)}
            onReview={(id) => router.push(`/map?node=${id}&path=in`)}
            onNarrow={narrow}
          />
          <div>
            <div className="diagnosis-graph">
              <GraphCanvas
                selected={target}
                hovered={hovered}
                onHover={setHovered}
                edges={edges}
                visibleIds={visible}
                onSelect={(id) => router.push(`/map?node=${id}`)}
                onEdge={setEdge}
                trace="in"
                diagnosticIds={ids}
              />
            </div>
            {edge ? (
              <RelationshipCard
                edge={edge}
                mode="student"
                onClose={() => setEdge(null)}
                onSelect={(id) => router.push(`/map?node=${id}`)}
              />
            ) : (
              <p className="diagnosis-graph-note">
                沿着真实的前置关系逐步检查。每次回答都会调整接下来的问题与高亮路径。点击已回答的知识点可以修改答案。
              </p>
            )}
            <Link
              className="text-link"
              href={`/map?mode=teacher&node=${target}`}
            >
              从教师视角查看教学路径 ↗
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
