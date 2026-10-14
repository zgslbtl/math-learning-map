import { redirect } from "next/navigation";
import { Header, Footer } from "@/components/Brand";
export const metadata = { title: "开源仓库" };
export default function Github() {
  const url = process.env.NEXT_PUBLIC_GITHUB_URL;
  if (url && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(url))
    redirect(url);
  return (
    <>
      <Header />
      <main id="main" className="document-page">
        <span className="eyebrow">OPEN SOURCE / REPOSITORY</span>
        <h1>开放，从可检查开始。</h1>
        <p className="document-lead">
          源代码、演示数据、JSON Schema 和研究方法文档已保存在 GitHub 私有仓库中。
          获得访问权限的协作者可以查看和提出修改。
        </p>
        <section>
          <h2>访问项目仓库</h2>
          <p>
            <a href="https://github.com/zgslbtl/math-learning-map">
              打开 Math Learning Map 仓库
            </a>
            。仓库仅对受邀成员开放；公开的学习地图可直接在本站浏览。
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
