"use client";
import { useState } from "react";
import { byId, traverse } from "@/lib/graph";
import type { Dependency } from "@/lib/types";
export default function TeacherTools({
  id,
  edges,
  onTrace,
}: {
  id: string;
  edges: Dependency[];
  onTrace: (v: "in" | "out" | "both") => void;
}) {
  const [generated, setGenerated] = useState(false),
    [message, setMessage] = useState("");
  const path = [...traverse(id, "in", edges), id].sort(
    (a, b) => byId[a].y - byId[b].y,
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setMessage("教学链接已复制");
    } catch {
      setMessage("复制不可用，请复制浏览器地址栏中的链接");
    }
  }
  async function png() {
    try {
      const svg = document.querySelector(
        "#learning-graph",
      ) as SVGSVGElement | null;
      if (!svg) throw new Error("地图未加载");
      const clone = svg.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("width", "1600");
      clone.setAttribute("height", "1200");
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const serialized = new XMLSerializer().serializeToString(clone);
      const url = URL.createObjectURL(
        new Blob([serialized], { type: "image/svg+xml;charset=utf-8" }),
      );
      const image = new Image();
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("导出失败"));
        image.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1320;
      const c = canvas.getContext("2d")!;
      c.fillStyle = "#f5f3ee";
      c.fillRect(0, 0, 1600, 1320);
      c.drawImage(image, 0, 80, 1600, 1200);
      c.fillStyle = "#171817";
      c.font = "26px sans-serif";
      c.fillText(`${byId[id].name_zh} · 教学路径 / Math Learning Map`, 50, 45);
      c.font = "16px sans-serif";
      c.fillText("MATH LEARNING MAP · OPEN LAB 001", 50, 1300);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${id}-teaching-path.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      setMessage("PNG 已导出");
    } catch {
      setMessage("导出失败，请使用打印保存为 PDF");
    }
  }
  return (
    <section className="teacher-tools">
      <span className="eyebrow">TEACHING PATH / 备课路径</span>
      <div className="tool-row">
        <button onClick={() => onTrace("in")}>向前追溯</button>
        <button onClick={() => onTrace("out")}>查看后续</button>
      </div>
      <button
        className="button dark"
        onClick={() => {
          setGenerated(true);
          onTrace("in");
        }}
      >
        生成局部教学路径 ↗
      </button>
      {generated && (
        <div className="generated-path">
          <p>按示意进阶排列 · {path.length} 个知识点</p>
          <ol>
            {path.map((n) => (
              <li key={n}>{byId[n].name_zh}</li>
            ))}
          </ol>
          <div className="tool-row">
            <button onClick={png}>PNG 导出</button>
            <button onClick={copy}>复制链接</button>
            <button onClick={() => window.print()}>打印</button>
          </div>
        </div>
      )}
      <p role="status" className="tool-message">
        {message}
      </p>
    </section>
  );
}
