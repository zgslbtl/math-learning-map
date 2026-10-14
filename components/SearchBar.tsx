"use client";
import { useRef, useState, useEffect } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { topics } from "@/lib/graph";
export default function SearchBar({
  value,
  onChange,
  onSelect,
  strict,
}: {
  value: string;
  onChange: (v: string) => void;
  onSelect: (id: string) => void;
  strict: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState(0);
  const results = topics
    .filter(
      (t) =>
        (!strict ||
          ["verified", "teacher-reviewed", "researcher-reviewed"].includes(
            t.review_status,
          )) &&
        (t.name_zh.includes(value.trim()) ||
          t.name_en.toLowerCase().includes(value.trim().toLowerCase())),
    )
    .slice(0, 7);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        )
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <div className="search-wrap">
      <Search size={19} />
      <input
        ref={input}
        role="combobox"
        aria-label="搜索知识点"
        aria-expanded={!!value}
        aria-controls="search-results"
        aria-autocomplete="list"
        aria-activedescendant={
          value && results[index] ? `result-${results[index].id}` : undefined
        }
        value={value}
        placeholder="搜索「二次函数」「勾股定理」……"
        onChange={(e) => {
          onChange(e.target.value);
          setIndex(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setIndex((i) => Math.min(i + 1, results.length - 1));
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            setIndex((i) => Math.max(i - 1, 0));
          }
          if (e.key === "Escape") onChange("");
          if (e.key === "Enter" && results[index]) onSelect(results[index].id);
        }}
      />
      <kbd>/</kbd>
      {value && (
        <div className="search-results" id="search-results" role="listbox">
          {results.length ? (
            results.map((t, i) => (
              <button
                id={`result-${t.id}`}
                role="option"
                aria-selected={i === index}
                key={t.id}
                className={i === index ? "active" : ""}
                onClick={() => onSelect(t.id)}
              >
                <span>
                  {t.name_zh}
                  <small>{t.name_en}</small>
                </span>
                <span>
                  {t.grade} 年级 <ArrowUpRight size={15} />
                </span>
              </button>
            ))
          ) : (
            <p>
              没有找到知识点。
              {strict
                ? "当前尚无已审核数据，可关闭严格审核筛选。"
                : "试试“函数”或“方程”。"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
