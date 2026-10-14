import { Header, Footer } from "@/components/Brand";
import Link from "next/link";
export const metadata = { title: "地图如何构建" };
export default function Methodology() {
  return (
    <>
      <Header />
      <main id="main" className="document-page">
        <span className="eyebrow">METHODOLOGY / VERSION 0.1.0</span>
        <h1>每一条线，都需要一个理由。</h1>
        <p className="document-lead">
          这是一种开放、持续修订的数学知识关系表达，并非数学结构的唯一答案。
        </p>
        <section>
          <h2>从课程到可讨论的关系</h2>
          <ol className="process-list">
            {[
              [
                "课程参考",
                "以中国初中数学常见知识与 2022 版义务教育课程标准领域为参考。当前尚未逐条对齐课标，年级与学期安排为演示。",
              ],
              [
                "知识拆解",
                "每个知识点包含定义、目标、掌握证据、常见误区与检查问题。",
              ],
              [
                "关系建模",
                "source → target 表示前置、支持或应用关系。每条关系写明为什么连接。",
              ],
              [
                "研究者审核 · 待开展",
                "核对数学准确性、依赖类型及证据来源，记录审核者与版本。",
              ],
              [
                "教师审核 · 待开展",
                "结合教材、教学经验与学生表现检验关系强度。",
              ],
              ["开放修订", "收集可追踪的反馈，修订数据并发布变更记录。"],
            ].map(([h, p], i) => (
              <li key={h}>
                <b>
                  0{i + 1} / {h}
                </b>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>三种连接，不代表同一种依赖</h2>
          <p>
            <b>实线 · 核心前置：</b>当前设定学习目标通常需要的基础。
            <br />
            <b>虚线 · 支持知识：</b>有帮助，或某一种解法需要，但并非普遍必要。
            <br />
            <b>点线 · 应用延伸：</b>把一个概念用于新的任务或情境。
          </p>
          <p>
            例如，因式分解支持部分一元二次方程的求解；它不是所有解法都必须掌握的先决条件。
          </p>
        </section>
        <section>
          <h2>诚实呈现审核状态</h2>
          <p>Candidate → Researcher Reviewed → Teacher Reviewed → Verified</p>
          <p>
            当前 36 个节点和 46 条普通关系均为 <code>demo-draft</code>，另有 1
            条 <code>candidate</code>{" "}
            关系。没有任何记录已经通过人工审核。学生模式默认显示明确标注的演示内容，候选关系只可在教师模式手动打开。“仅看已审核”目前会显示空图。
          </p>
          <p>
            正式教学发布前，应将完成真实人工审核的记录连同审核者、依据和日期提交，切换至严格审核展示。
          </p>
        </section>
        <section>
          <h2>自查如何工作</h2>
          <p>
            从选定概念的核心前置开始。回答“会”时继续检查其他前置；“不确定”或“不会”时向更早的知识回溯。完成后优先提出自报薄弱点中较早的复习起点。对于一元二次方程，另标明因式分解解法的专项检查。
          </p>
          <p>
            结果只表示“可能值得检查”，不构成能力测量。它不能代替作答证据与教师判断。
          </p>
        </section>
        <section>
          <h2>数据、来源与隐私</h2>
          <p>
            所有演示内容为本项目原创辅助生成，不复制参考项目
            taxonomy。课标领域对齐为候选；目前没有逐条引用教材或研究论文。没有收集个人信息、发送自查答案或接入分析服务。
          </p>
          <Link href="/contribute">提出关系修订建议 ↗</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
