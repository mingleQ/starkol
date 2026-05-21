import Link from "next/link";
import { SK, SKLockup } from "@/components/sk";

const SECTIONS = [
  {
    id: "entry", title: "入驻 · ENTRY", subtitle: "新达人第一次见到 AI 经纪人",
    cards: [
      { href: "/onboarding", no: "01", title: "达人入驻 · AI 体检报告", desc: "身份认证 → 平台绑定 → AI 体检 (92/100) → 激活经纪人", tone: SK.pop },
    ],
  },
  {
    id: "brand", title: "品牌方 · BRAND", subtitle: "登录后的 4 个核心场景",
    cards: [
      { href: "/brand/dashboard", no: "02", title: "工作台总览", desc: "KPI · 进行中合作 · AI 推荐可签达人 · ROI", tone: SK.accent },
      { href: "/brand/brief", no: "03", title: "发布需求 + AI 实时匹配", desc: "边填 brief 边从 3,124 位达人撮合 Top 4 + 3 套组合", tone: SK.accent },
      { href: "/brand/library", no: "04", title: "达人库浏览", desc: "智能筛选 + 4×3 达人卡片墙 + AI Copilot", tone: SK.accent },
      { href: "/brand/recap", no: "05", title: "数据复盘报告", desc: "漏斗实际 vs 预测 · Top 内容 · AI 起草下季 brief", tone: SK.accent },
    ],
  },
  {
    id: "talent", title: "运动达人 · TALENT", subtitle: "登录后看到的机会与履约",
    cards: [
      { href: "/talent/dashboard", no: "06", title: "工作台 + 机会收件箱", desc: "收益在前 · AI 排序的机会 · 议价战绩", tone: SK.ink },
      { href: "/talent/deal-room", no: "07", title: "Deal Room · AI 居中履约", desc: "7 步时间线 · AI 居中沟通 · 资金托管 T+3", tone: SK.ink },
    ],
  },
  {
    id: "infra", title: "AI 商业化中台 · INFRASTRUCTURE", subtitle: "把『数据沉淀』显性化",
    cards: [
      { href: "/platform", no: "08", title: "五能力一闭环 · 数据资产", desc: "撮合/提案/沟通/履约/复盘 + 实时事件流 + 6 大数据资产", tone: SK.pop },
    ],
  },
];

export default function PlatformMap() {
  return (
    <div style={{ minHeight: "100vh", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', paddingBottom: 60 }}>
      <div style={{ background: "linear-gradient(135deg, #0a1a28 0%, #123047 60%, #1a2c52 100%)", color: "#fff", padding: "44px 56px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=2400&q=70&auto=format)", backgroundSize: "cover", backgroundPosition: "center 30%", opacity: 0.14, maskImage: "linear-gradient(90deg, transparent 0%, transparent 40%, #000 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 26, display: "flex", alignItems: "center", gap: 16 }}>
            <SKLockup height={34} dark />
            <Link href="/" className="mono" style={{ fontSize: 11, letterSpacing: ".18em", color: "rgba(255,255,255,.6)", textDecoration: "none", border: "1px solid rgba(255,255,255,.2)", borderRadius: 999, padding: "5px 12px" }}>← 返回首页</Link>
          </div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: ".28em", color: SK.popSoft, fontWeight: 600 }}>PLATFORM MAP · 平台地图</div>
          <h1 className="archivo" style={{ margin: "10px 0 0", fontSize: 44, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1.05 }}>
            星纪鲤 · AI 经纪人驱动的<span style={{ color: SK.popSoft }}>体育营销平台</span>
          </h1>
          <p style={{ marginTop: 14, maxWidth: 680, fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,.78)" }}>
            一边让体育明星、运动达人入驻获得 AI 经纪人；一边让品牌方入驻完成撮合、提案、履约、复盘。
            选一个身份进去，或点右下角「▶ 引导演示」自动带你走一遍。
          </p>

          {/* two role entries */}
          <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
            <Link href="/brand/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: SK.accent, color: "#fff", textDecoration: "none", padding: "14px 24px", borderRadius: 999, fontSize: 15, fontWeight: 800, boxShadow: `0 10px 30px -10px ${SK.accent}` }}>
              品牌方 · 发布需求 <span>→</span>
            </Link>
            <Link href="/onboarding" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.08)", color: "#fff", textDecoration: "none", padding: "14px 24px", borderRadius: 999, fontSize: 15, fontWeight: 700, border: "1px solid rgba(255,255,255,.25)" }}>
              达人 · 一键入驻 <span>→</span>
            </Link>
          </div>

          <div style={{ display: "flex", gap: 22, marginTop: 26, flexWrap: "wrap" }}>
            {[
              { v: "3,124", k: "签约运动达人" },
              { v: "287", k: "活跃合作品牌" },
              { v: "12", k: "位奥运冠军" },
              { v: "8 屏", k: "平台核心场景" },
            ].map((s, i) => (
              <div key={i}>
                <div className="archivo-black" style={{ fontSize: 28, letterSpacing: "-.02em", color: i === 1 ? SK.popSoft : "#fff" }}>{s.v}</div>
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".14em", color: "rgba(255,255,255,.55)", marginTop: 2 }}>{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 56px 40px", display: "flex", flexDirection: "column", gap: 36 }}>
        {SECTIONS.map((sec) => (
          <section key={sec.id}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
              <h2 className="archivo" style={{ margin: 0, fontSize: 20, fontWeight: 900, color: SK.ink, letterSpacing: "-.01em" }}>{sec.title}</h2>
              <span style={{ fontSize: 13, color: SK.ink3 }}>{sec.subtitle}</span>
              <span style={{ flex: 1, height: 1, background: SK.line, marginLeft: 8 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
              {sec.cards.map((c) => (
                <Link key={c.href} href={c.href} style={{ textDecoration: "none" }}>
                  <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "18px 18px 16px", position: "relative", overflow: "hidden", height: "100%", boxShadow: "0 1px 2px rgba(10,26,40,.04)" }}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: c.tone }} />
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span className="archivo-black" style={{ fontSize: 26, color: c.tone, letterSpacing: "-.03em" }}>{c.no}</span>
                      <span style={{ color: c.tone, fontSize: 18 }}>→</span>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: SK.ink }}>{c.title}</div>
                    <div style={{ fontSize: 12.5, color: SK.ink3, marginTop: 6, lineHeight: 1.6 }}>{c.desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <div style={{ borderTop: `1px solid ${SK.line}`, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".18em", color: SK.ink3 }}>STAR KOI · v.2026 · 上海静安</span>
          <span style={{ fontSize: 12, color: SK.ink3 }}>主色 深青蓝 #09638A · 莫兰迪紫 #B56DB8 · 淡紫 #C1C2F3</span>
        </div>
      </div>
    </div>
  );
}
