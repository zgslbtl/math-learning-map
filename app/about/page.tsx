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
            香港理工大学教育设计实验室为项目品牌的初中数学学习地图原型。面向学生、教师、家长、师范生与教育研究者，让教材章节之外的知识联系变得可见。
          </p>
          <p>
            本页使用项目需求指定的名称；原型的内容不代表学校已审批的课程资料或经过验证的教学干预。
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
          <h2>第一版的边界</h2>
          <p>
            36 个原创演示知识点，47 条可解释关系。没有账号、学习记录上传、AI
            家教或后台分析。自查答案仅保存在当前页面内存，刷新后清除。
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
