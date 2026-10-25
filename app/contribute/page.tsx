import { Header, Footer } from "@/components/Brand";
import FeedbackForm from "@/components/FeedbackForm";
import Link from "next/link";
export const metadata = { title: "参与共建" };
export default function Contribute() {
  return (
    <>
      <Header />
      <main id="main" className="document-page">
        <span className="eyebrow">CONTRIBUTE / OPEN TO QUESTION</span>
        <h1>让下一条连接，更准确。</h1>
        <p className="document-lead">
          一个反例，一段教学经验，一条缺失的联系，都可以帮助地图变得更好。
        </p>
        <section>
          <h2>写下你的观察</h2>
          <p>
            本站不保存表单内容。填写后会下载 Markdown
            文件，由你决定如何分享。请避免填写学生姓名、成绩或其他个人信息。
          </p>
          <FeedbackForm />
        </section>
        <section>
          <h2>通过 GitHub 参与</h2>
          <p>
            仓库包含缺失知识、依赖建议、关系纠错、教师反馈与学生反馈模板。仓库目前对受邀协作者开放；新增关系会保留来源与讨论记录，再进入独立审校流程。
          </p>
          <Link href="/github">查看项目仓库状态 ↗</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
