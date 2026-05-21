"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const STEPS = [
  { route: "/", role: "门户", text: "星纪鲤对外门户首页：一句话讲清「AI 经纪人 + 体育垂直」，两个并列入口——品牌发需求 / 达人入驻。先以「品牌方」身份进去 →" },
  { route: "/brand/dashboard", role: "品牌", text: "品牌登录后的工作台——AI 经纪人已自动刷新 4 条洞察、撮合 2 个新档期、签发 1 份合同。" },
  { route: "/brand/brief", role: "品牌", text: "发布需求：你边填，AI 边从 3,124 位达人实时撮合 Top 4，并给出 3 套组合方案。" },
  { route: "/brand/library", role: "品牌", text: "也能自己逛达人库——47 位候选已被 AI 排序，竞品接洽风险实时提示。" },
  { route: "/brand/recap", role: "品牌", text: "项目结案，AI 自动生成复盘报告，还顺手起草了下一季 brief。" },
  { route: "/onboarding", role: "达人", text: "切到「达人」视角，从入驻看起——AI 第一天就给一份体检报告 92/100，这是吸引达人的钩子。" },
  { route: "/talent/dashboard", role: "达人", text: "达人工作台：收益在前——本月机会、待结算、AI 议价战绩一眼看到。" },
  { route: "/talent/deal-room", role: "达人", text: "Deal Room 履约现场：AI 居中沟通、自动起草话术、资金托管 T+3 自动结算。" },
  { route: "/platform", role: "中台", text: "最后——所有撮合/提案/沟通/履约/复盘都沉淀进 AI 商业化中台，数据越用越厚，这是平台壁垒。" },
];

const ACCENT = "#09638A";
const POP = "#B56DB8";

export default function DemoChrome() {
  const pathname = usePathname();
  const router = useRouter();
  const [guide, setGuide] = useState(false);
  const [step, setStep] = useState(0);

  const role =
    pathname?.startsWith("/brand") ? "品牌" :
    (pathname?.startsWith("/talent") || pathname === "/onboarding") ? "达人" :
    pathname === "/platform" ? "中台" :
    pathname === "/map" ? "门户" : "首页";

  const start = () => { setGuide(true); setStep(0); router.push(STEPS[0].route); };
  const go = (i: number) => { const n = Math.max(0, Math.min(STEPS.length - 1, i)); setStep(n); router.push(STEPS[n].route); };

  const quick = (label: string, href: string, on: boolean) => (
    <Link href={href} style={{
      fontSize: 12, fontWeight: 700, textDecoration: "none",
      padding: "6px 12px", borderRadius: 999,
      background: on ? ACCENT : "transparent",
      color: on ? "#fff" : "rgba(255,255,255,.7)",
      border: `1px solid ${on ? ACCENT : "rgba(255,255,255,.14)"}`,
    }}>{label}</Link>
  );

  if (guide) {
    const s = STEPS[step];
    const last = step === STEPS.length - 1;
    return (
      <div style={{
        position: "fixed", left: "50%", bottom: 20, transform: "translateX(-50%)", zIndex: 9999,
        width: 620, maxWidth: "calc(100% - 32px)",
        background: "rgba(10,26,40,.96)", backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,.14)", borderRadius: 16,
        padding: "14px 16px", boxShadow: "0 18px 50px -14px rgba(0,0,0,.7)", color: "#fff",
        fontFamily: '"Noto Sans SC", system-ui, sans-serif',
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10.5, letterSpacing: ".14em", color: POP, fontWeight: 700 }}>
            引导演示 · {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 4, background: "rgba(255,255,255,.1)", color: "#fff" }}>{s.role}</span>
          <span style={{ flex: 1 }} />
          <button onClick={() => setGuide(false)} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,.55)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>✕ 退出</button>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,.92)", marginBottom: 12 }}>{s.text}</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 4, flex: 1, alignItems: "center" }}>
            {STEPS.map((_, i) => (
              <span key={i} onClick={() => go(i)} style={{ width: i === step ? 18 : 7, height: 7, borderRadius: 4, background: i === step ? ACCENT : i < step ? "rgba(255,255,255,.5)" : "rgba(255,255,255,.18)", cursor: "pointer", transition: "all .2s" }} />
            ))}
          </div>
          <button onClick={() => go(step - 1)} disabled={step === 0} style={{ fontSize: 12.5, fontWeight: 600, padding: "8px 14px", borderRadius: 8, background: "transparent", color: step === 0 ? "rgba(255,255,255,.3)" : "#fff", border: "1px solid rgba(255,255,255,.18)", cursor: step === 0 ? "default" : "pointer" }}>‹ 上一步</button>
          {last ? (
            <button onClick={() => setGuide(false)} style={{ fontSize: 12.5, fontWeight: 800, padding: "8px 16px", borderRadius: 8, background: POP, color: "#fff", border: "none", cursor: "pointer" }}>完成 ✓</button>
          ) : (
            <button onClick={() => go(step + 1)} style={{ fontSize: 12.5, fontWeight: 800, padding: "8px 16px", borderRadius: 8, background: ACCENT, color: "#fff", border: "none", cursor: "pointer" }}>下一步 ›</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: "fixed", left: "50%", bottom: 18, transform: "translateX(-50%)", zIndex: 9999,
      display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "center",
      background: "rgba(10,26,40,.92)", backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,.12)", borderRadius: 999,
      padding: "8px 10px 8px 16px", boxShadow: "0 12px 40px -12px rgba(0,0,0,.6)",
      maxWidth: "calc(100% - 24px)", fontFamily: '"Noto Sans SC", system-ui, sans-serif',
    }}>
      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: ".22em", color: "rgba(255,255,255,.5)" }}>STAR&nbsp;KOI · DEMO</span>
      <span style={{ width: 1, height: 16, background: "rgba(255,255,255,.15)" }} />
      {quick("首页", "/", role === "首页")}
      {quick("品牌端", "/brand/dashboard", role === "品牌")}
      {quick("达人端", "/talent/dashboard", role === "达人")}
      {quick("中台", "/platform", role === "中台")}
      {quick("平台地图", "/map", role === "门户")}
      <button onClick={start} style={{ fontSize: 12, fontWeight: 800, padding: "6px 14px", borderRadius: 999, background: POP, color: "#fff", border: "none", display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>▶ 引导演示</button>
    </div>
  );
}
