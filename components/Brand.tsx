import Link from "next/link";
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Math Learning Map 首页">
      <span className="brand-mark">✳</span>
      <span>
        OPEN LAB<span className="brand-number">001</span>
        <small>POLYU EDUCATION DESIGN LAB</small>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav>
        <Link href="/map">
          探索地图 <span>↗</span>
        </Link>
        <Link href="/map?mode=teacher&node=quadratic-function">教师模式</Link>
        <Link href="/about">关于项目</Link>
        <Link href="/github" className="nav-github">
          GitHub ↗
        </Link>
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div>
        <span className="eyebrow">POLYU EDUCATION DESIGN LAB</span>
        <h2>Research made usable.</h2>
        <p>让教育研究成为可以探索、质疑和共同改进的工具。</p>
      </div>
      <div>
        <Link href="/methodology">构建方法 ↗</Link>
        <Link href="/contribute">参与共建 ↗</Link>
        <Link href="/github">GitHub ↗</Link>
        <small>OPEN LAB #001 · 2026 · MATH LEARNING MAP</small>
      </div>
    </footer>
  );
}
