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
          源代码、知识数据、JSON Schema 和研究方法文档可在 GitHub
          公开仓库中查看。
        </p>
        <section>
          <h2>访问项目仓库</h2>
          <p>
            <a href="https://github.com/zgslbtl/math-learning-map">
              打开 Math Learning Map 仓库
            </a>
            。欢迎通过 GitHub 提交问题或建议。
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
