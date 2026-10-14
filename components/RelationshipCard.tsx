import { X } from "lucide-react";
import { byId, relationLabels, statusLabels } from "@/lib/graph";
import type { Dependency, Mode } from "@/lib/types";
export default function RelationshipCard({
  edge,
  mode,
  onClose,
  onSelect,
}: {
  edge: Dependency;
  mode: Mode;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  return (
    <section className="relationship-card" aria-label="关系解释">
      <div className="panel-overline">
        <span>WHY THIS CONNECTION?</span>
        <button onClick={onClose} aria-label="关闭关系解释">
          <X size={17} />
        </button>
      </div>
      <h3>为什么它们相连？</h3>
      <div className="relationship-pair">
        <button onClick={() => onSelect(edge.source)}>
          {byId[edge.source].name_zh}
        </button>
        <span>↓</span>
        <button onClick={() => onSelect(edge.target)}>
          {byId[edge.target].name_zh}
        </button>
      </div>
      <span className="small-tag">{relationLabels[edge.relation_type]}</span>
      <p>{edge.reason}</p>
      {mode === "teacher" && (
        <dl className="metadata">
          <dt>审核状态</dt>
          <dd>{statusLabels[edge.review_status]}</dd>
          <dt>置信度</dt>
          <dd>{edge.confidence}</dd>
          <dt>依据</dt>
          <dd>{edge.evidence_basis}（原型判断，未人工验证）</dd>
          <dt>来源</dt>
          <dd>{edge.source_refs.join(", ")}</dd>
        </dl>
      )}
    </section>
  );
}
