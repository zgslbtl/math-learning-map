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
          源代码、演示数据、JSON Schema 和研究方法文档已包含在本地项目中。公共
          GitHub 仓库尚未配置。
        </p>
        <section>
          <h2>发布后连接仓库</h2>
          <p>
            维护者创建并推送仓库后，在部署环境设置{" "}
            <code>NEXT_PUBLIC_GITHUB_URL</code>{" "}
            为实际仓库地址，再重新构建。这一入口将直接跳转到该仓库。
          </p>
          <p>没有使用虚构的仓库链接，也没有自动创建远程仓库。</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
