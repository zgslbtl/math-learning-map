import Link from "next/link";
import { Header, Footer } from "@/components/Brand";
import StoryGraph from "@/components/StoryGraph";
export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="hero-topline">
            <span className="eyebrow">
              <i /> OPEN LAB #001
            </span>
            <span className="eyebrow">AN OPEN ATLAS OF MATHEMATICS</span>
          </div>
          <h1>
            初中数学，
            <br />
            其实是一张
            <span className="network-word">
              网
              <svg viewBox="0 0 150 135" aria-hidden="true">
                <path d="M 6 120 Q 82 135 143 106" />
                <circle cx="7" cy="120" r="4" />
                <circle cx="143" cy="106" r="4" />
              </svg>
            </span>
            。
          </h1>
          <div className="hero-bottom">
            <div>
              <p className="english-headline">Math is a network, not a list.</p>
              <p className="hero-description">
                你现在学习的每一个知识，
                <br />
                都来自过去，也通向未来。
              </p>
              <div className="hero-actions">
                <Link className="button dark" href="/map">
                  开始探索数学地图 <span>↗</span>
                </Link>
                <Link className="text-link" href="/map?mode=teacher">
                  我是教师 ↗
                </Link>
              </div>
            </div>
            <div className="hero-note">
              <span>01 — 连接，比目录更重要</span>
              <p>
                不只是知道学什么。
                <br />
                也理解为什么，和下一步。
              </p>
              <span className="scroll-hint">
                向下探索 <span>↓</span>
              </span>
            </div>
          </div>
          <div className="hero-ruler">
            <span>初中数学知识地图 / MATH LEARNING MAP</span>
            <span>36 个知识点 · 4 个领域 · 持续生长中</span>
          </div>
        </section>
        <section className="story section-pad">
          <div className="story-copy">
            <span className="eyebrow">01 / FOLLOW THE CONNECTIONS</span>
            <h2>
              为什么
              <br />
              二次函数学不会？
            </h2>
            <p>
              有时，卡住的地方不在眼前。
              <br />
              沿着知识之间的联系往回走，
              <br />
              你可能会发现，一块更早的拼图还没有拼好。
            </p>
            <Link href="/concept/quadratic-function" className="text-link">
              从二次函数开始，向前追溯 ↗
            </Link>
          </div>
          <StoryGraph />
        </section>
        <section className="preview section-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow">02 / FIND YOUR STARTING POINT</span>
              <h2>从你正在学的开始。</h2>
            </div>
            <p>
              选一个知识点，看看它从哪里来，
              <br />
              又会通向哪里。
            </p>
          </div>
          <div className="concept-index">
            {[
              [
                "01",
                "二次函数",
                "Quadratic functions",
                "quadratic-function",
                "orange",
              ],
              ["02", "勾股定理", "Pythagorean theorem", "pythagoras", "blue"],
              ["03", "概率", "Probability", "probability", "green"],
            ].map(([n, z, e, id, c]) => (
              <Link
                href={`/concept/${id}`}
                key={id}
                className={`index-item ${c}`}
              >
                <span className="index-number">{n}</span>
                <span className="index-concept">
                  <b>{z}</b>
                  <small>{e}</small>
                </span>
                <span>↗</span>
              </Link>
            ))}
          </div>
          <div className="preview-caption">
            <span>每个知识点，都有自己的来路与去向。</span>
            <Link href="/map">查看完整地图 ↗</Link>
          </div>
        </section>
        <section className="audience section-pad">
          <div>
            <span className="eyebrow">FOR STUDENTS / 给学生</span>
            <h2>找到卡住的那一步。</h2>
            <p>Find where you’re stuck.</p>
            <p>
              不必重学整章。先看前置知识，做一次简短自查，找到一个具体的复习起点。
            </p>
            <Link className="text-link" href="/concept/quadratic-function">
              试试知识自查 ↗
            </Link>
          </div>
          <div>
            <span className="eyebrow">FOR TEACHERS / 给教师</span>
            <h2>看见章节之外的联系。</h2>
            <p>See beyond the chapter.</p>
            <p>
              查看关系理由、掌握证据与常见误区，把局部知识网络带进备课与课堂。
            </p>
            <Link className="text-link" href="/map?mode=teacher">
              进入教师模式 ↗
            </Link>
          </div>
        </section>
        <section className="open-section section-pad">
          <span className="eyebrow">03 / OPEN BY DESIGN</span>
          <h2>
            开放探索。
            <br />
            开放质疑。
            <br />
            <span>一起，让它更准确。</span>
          </h2>
          <div className="open-copy">
            <p>
              这不是数学知识结构的唯一答案，
              <br />
              而是一张可以共同修订的学习地图。
            </p>
            <p className="muted">
              当前版本为未经过人工审核的演示原型。
              <br />
              关系解释、课程对齐与年级安排均欢迎教师评议。
            </p>
            <Link className="button outline" href="/contribute">
              参与共建 <span>↗</span>
            </Link>
          </div>
        </section>
        <section className="method-strip section-pad">
          <span className="eyebrow">04 / HOW WE BUILD IT</span>
          <div>
            {[
              "课程参考",
              "知识拆解",
              "关系建模",
              "研究者审核",
              "教师审核",
              "开放修订",
            ].map((x, i) => (
              <span key={x}>
                <small>0{i + 1}</small>
                {x}
                {i < 5 && <b>→</b>}
              </span>
            ))}
          </div>
          <Link className="text-link" href="/methodology">
            了解方法与审核进度 ↗
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
