import { domains, relationLabels } from "@/lib/graph";
import type { ExplorerState } from "@/lib/useExplorer";
import type { RelationType } from "@/lib/types";
function toggle<T>(items: T[], item: T) {
  return items.includes(item)
    ? items.filter((x) => x !== item)
    : [...items, item];
}
export default function FilterPanel({ s }: { s: ExplorerState }) {
  return (
    <aside className="filters" aria-label="地图筛选">
      <div className="filter-head">
        <span className="eyebrow">探索范围</span>
        <button
          onClick={() => {
            s.setActiveGrades([7, 8, 9]);
            s.setActiveDomains(domains.map((d) => d.id));
            s.setRelations(["hard_prerequisite", "supporting", "application"]);
            s.setStrict(false);
          }}
        >
          重置
        </button>
      </div>
      <fieldset>
        <legend>
          年级 <small>GRADE</small>
        </legend>
        <div className="grade-buttons">
          {[7, 8, 9].map((g) => (
            <button
              key={g}
              aria-pressed={s.activeGrades.includes(g)}
              onClick={() => s.setActiveGrades(toggle(s.activeGrades, g))}
            >
              {g}
              <small>年级</small>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>
          数学领域 <small>DOMAIN</small>
        </legend>
        {domains.map((d) => (
          <label className="check-row" key={d.id}>
            <input
              type="checkbox"
              checked={s.activeDomains.includes(d.id)}
              onChange={() => s.setActiveDomains(toggle(s.activeDomains, d.id))}
            />
            <i style={{ background: d.color }} />
            {d.name_zh}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>
          知识关系 <small>RELATION</small>
        </legend>
        {(Object.keys(relationLabels) as RelationType[]).map((r) => (
          <label key={r} className="check-row">
            <input
              type="checkbox"
              checked={s.relations.includes(r)}
              onChange={() => s.setRelations(toggle(s.relations, r))}
            />
            <span className={`line-swatch ${r}`} />
            {relationLabels[r]}
          </label>
        ))}
      </fieldset>
      {s.mode === "teacher" && (
        <fieldset>
          <legend>
            数据审核 <small>REVIEW</small>
          </legend>
          <label className="check-row">
            <input
              type="checkbox"
              checked={s.strict}
              onChange={(e) => s.setStrict(e.target.checked)}
            />
            仅看已审核
          </label>
          {s.mode === "teacher" && (
            <label className="check-row">
              <input
                type="checkbox"
                checked={s.candidate}
                onChange={(e) => s.setCandidate(e.target.checked)}
              />
              显示候选关系
            </label>
          )}
          <p className="filter-note">
            已审校视图只显示有明确审校记录的条目；当前尚无此类条目。
          </p>
        </fieldset>
      )}
      <div className="filter-bottom">
        <span>一张持续生长的地图。</span>
        <a href="/methodology">如何构建？ ↗</a>
      </div>
    </aside>
  );
}
