"use client";
import { useState } from "react";
export default function FeedbackForm() {
  const [status, setStatus] = useState("");
  return (
    <form
      className="feedback-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body = `# Math Learning Map feedback\n\n类型：${data.get("type")}\n起点：${data.get("source")}\n终点：${data.get("target")}\n\n## 建议与理由\n${data.get("reason")}\n\n## 参考或教学经验\n${data.get("evidence")}\n\nDataset v0.1.0\n`;
        const url = URL.createObjectURL(
          new Blob([body], { type: "text/markdown;charset=utf-8" }),
        );
        const a = document.createElement("a");
        a.href = url;
        a.download = "math-map-feedback.md";
        a.click();
        URL.revokeObjectURL(url);
        setStatus(
          "反馈文件已生成并下载。尚未发送，请交给项目维护者或发布到项目 GitHub Issue。",
        );
      }}
    >
      <label>
        反馈类型
        <select name="type">
          <option>建议知识关系</option>
          <option>报告错误关系</option>
          <option>建议缺失知识点</option>
          <option>教师反馈</option>
          <option>学生反馈</option>
        </select>
      </label>
      <label>
        起点知识 / 当前知识
        <input name="source" required placeholder="例如：因式分解" />
      </label>
      <label>
        终点知识（关系建议时填写）
        <input name="target" placeholder="例如：一元二次方程" />
      </label>
      <label>
        建议与理由
        <textarea
          name="reason"
          required
          minLength={10}
          placeholder="请说明你想修改什么，以及为什么。"
        />
      </label>
      <label>
        参考资料或教学经验
        <textarea
          name="evidence"
          required
          placeholder="教材章节、题目例子、课堂观察，或说明暂无参考。"
        />
      </label>
      <button type="submit" className="button dark">
        下载反馈草稿 ↗
      </button>
      <p role="status" className="form-status">
        {status}
      </p>
    </form>
  );
}
