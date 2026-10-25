import { Header, Footer } from "@/components/Brand";
import Link from "next/link";
export const metadata = { title: "关于 Open Lab" };
export default function About() {
  return (
    <>
      <Header />
      <main id="main" className="document-page">
        <span className="eyebrow">ABOUT / OPEN LAB #001</span>
        <h1>Research made usable.</h1>
        <p className="document-lead">
          让教育研究成果成为公众可以看到、使用、探索、质疑和共同改进的开放工具。
        </p>
        <section>
          <h2>初中数学，其实是一张网。</h2>
          <p>
            Math Learning Map 是以 PolyU Education Design Lab /
            香港理工大学教育设计实验室为项目品牌的开放式初中数学知识地图。面向学生、教师、家长、师范生与教育研究者，让教材章节之外的知识联系变得可见。
          </p>
          <p>
            地图提供探索和讨论的视角，不等同于学校审批的课程材料或已经验证的教学干预。
          </p>
        </section>
        <section>
          <h2>从研究出发，回到研究。</h2>
          <p>
            Research → Prototype → Public Use → Feedback → Revision → Research
            Insight
          </p>
          <p>
            我们关注的问题很具体：学生能否找到一个知识点？能否理解它的前置关系？解释连接的理由是否帮助学习？教师能否用局部网络讨论教学顺序？
          </p>
        </section>
        <section>
          <h2>使用边界</h2>
          <p>
            地图收录 36 个知识点和 47
            条可解释关系。没有账号或学习记录上传；自查答案仅保存在当前页面内存，刷新后清除。知识关系与建议学习顺序仍欢迎独立审校和课堂讨论。
          </p>
          <Link className="button dark" href="/map">
            开始探索 ↗
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
