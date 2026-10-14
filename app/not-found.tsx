import Link from "next/link";
import { Header } from "@/components/Brand";
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="error-page">
        <span className="eyebrow">404 / NOT ON THIS MAP YET</span>
        <h1>这个知识点还未收录。</h1>
        <p>可以回到地图，搜索其他知识点。</p>
        <Link className="button dark" href="/map">
          回到地图 ↗
        </Link>
      </main>
    </>
  );
}
