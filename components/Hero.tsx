"use client";
// Hero.tsx — STAR KOI 对外门户首页（从设计 bundle 的 hero.jsx 重建为生产 Next.js，丢掉 Tweaks 设计工具脚手架）
import { useState, useEffect } from "react";
import Link from "next/link";

/* ───────────────────────── Brand config (baked-in defaults) ─────────────── */
// 默认调色板：星纪鲤正式 VI（深青蓝 / 淡紫 / 莫兰迪紫）
const palette = { accent: "#09638A", pop: "#C1C2F3", purple: "#B56DB8", deep: "#0a1a28", deep2: "#172a3e", line: "#B56DB8" };
// 默认背景：雪山单板（张嘉豪）
const bg = { url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=2400&q=80&auto=format&fit=crop", label: "ALPINE · 2026", caption: "Snowboard / 张嘉豪" };
// 默认主标题：AI 经纪人 · 体育营销新基建
const head = {
  eyebrow: "AI 经纪人 · 体育营销新基建",
  lines: ["AI 经纪人", "重塑体育营销"],
  accentWord: "经纪人",
  sub: "撮合 → 提案 → 履约 → 复盘，一个 AI 闭环连接 3000+ 体育达人与全球品牌。资金托管、合规护航。",
};

/* 顶部导航 -> 真实路由（无独立营销页的项指向平台地图 /map，避免死链） */
const NAV = [
  { label: "平台能力", href: "/platform" },
  { label: "AI 经纪人", href: "/platform" },
  { label: "运动达人", href: "/brand/library" },
  { label: "品牌案例", href: "/brand/recap" },
  { label: "出海", href: "/map" },
  { label: "关于我们", href: "/map" },
];

const STATS = [
  { num: "3000+", label: "签约运动达人" },
  { num: "12", label: "位奥运冠军" },
  { num: "8", label: "大内容平台" },
  { num: "3", label: "大垂直板块" },
];

const PLATFORMS = [
  { key: "rednote", name: "小红书" },
  { key: "douyin", name: "抖音" },
  { key: "weixin", name: "视频号" },
  { key: "bilibili", name: "B 站" },
  { key: "tiktok", name: "TikTok" },
  { key: "instagram", name: "Instagram" },
  { key: "youtube", name: "YouTube" },
  { key: "x", name: "X" },
];

const ATHLETES = [
  { name: "范可新", tag: "短道速滑 · 国家队领军" },
  { name: "李小鹏", tag: "体操奥运冠军 · 劳伦斯成员" },
  { name: "林跃", tag: "跳水奥运冠军" },
  { name: "孙佳俊", tag: "巴黎奥运 · 4×100 混合泳金牌" },
  { name: "张嘉豪", tag: "中国野雪第一人 · FIS 亚洲第一" },
  { name: "米家和", tag: "职业高尔夫 · 多项大赛冠军" },
  { name: "贾俄仁加", tag: "越野跑世界冠军" },
  { name: "郑少忠", tag: "世界健美冠军" },
  { name: "陈佩娜", tag: "帆板世界冠军" },
  { name: "叶沃诚", tag: "中国高尔夫职业巡回赛" },
  { name: "张丁月", tag: "中国高山滑雪" },
  { name: "福原爱", tag: "乒乓球世界冠军" },
];

const AI_SCENES = [
  {
    side: "brand",
    user: "想找一位冬季单板达人，预算 30 万，要能拍 vlog + 直播带货。",
    bot: [
      "已匹配 12 位 · 张嘉豪、张丁月等 3 位档期可对接",
      "建议组合：1 位头部 + 2 位垂腰，预估 ROI 1 : 4.2",
      "👉 一键发起提案 · 资金托管自动开启",
    ],
  },
  {
    side: "kol",
    user: "下个月想接滑雪类合作，能帮我谈一下吗？",
    bot: [
      "Burton、CAPITA、可隆 3 家正在询价",
      "AI 已为你拟定话术 · 预估报价 8–15 万 / 条",
      "👉 履约 T+3 结算 · 已为你跳过 5 个低价坑",
    ],
  },
  {
    side: "brand",
    user: "下季度想要一位奥运冠军做品牌大使，覆盖家庭客群。",
    bot: [
      "推荐：李小鹏（体操）· 林跃（跳水）",
      "覆盖家庭客群 1.2 亿 · 历史合作正向率 96%",
      "👉 经纪人 AI 已生成 3 套合作方案",
    ],
  },
  {
    side: "brand",
    user: "我们是法国品牌，想进中国市场，从马拉松圈起步。",
    bot: [
      "贾俄仁加（越野世界冠军）+ 4 位垂腰可组",
      "中法双语提案已生成 · 跨境合同模板已就绪",
      "👉 TikTok + 小红书 双平台铺量",
    ],
  },
];

/* ───────────────────────── Typewriter hook ──────────────────────────────── */
function useTypewriter(scene: any, run: boolean) {
  const [phase, setPhase] = useState(0); // 0 user typing, 1 user done, 2 bot typing, 3 bot done
  const [userText, setUserText] = useState("");
  const [botLines, setBotLines] = useState<string[]>([]);
  const [currentBotLine, setCurrentBotLine] = useState("");

  useEffect(() => {
    if (!run) return;
    setUserText(""); setBotLines([]); setCurrentBotLine(""); setPhase(0);
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    (async () => {
      for (let i = 1; i <= scene.user.length; i++) {
        if (cancelled) return;
        setUserText(scene.user.slice(0, i));
        await sleep(22 + Math.random() * 30);
      }
      setPhase(1);
      await sleep(450);
      setPhase(2);
      for (let li = 0; li < scene.bot.length; li++) {
        const line = scene.bot[li];
        for (let i = 1; i <= line.length; i++) {
          if (cancelled) return;
          setCurrentBotLine(line.slice(0, i));
          await sleep(14 + Math.random() * 18);
        }
        setBotLines((prev) => [...prev, line]);
        setCurrentBotLine("");
        await sleep(280);
      }
      setPhase(3);
    })();

    return () => { cancelled = true; };
  }, [scene, run]);

  return { phase, userText, botLines, currentBotLine };
}

/* ───────────────────────── Small components ─────────────────────────────── */
function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <img src="/assets/logo-mark.png" alt="STAR KOI"
        style={{ width: 44, height: "auto", display: "block", filter: "invert(1)", userSelect: "none" }}
        draggable={false} />
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "0.06em", color: "#fff" }}>星纪鲤</div>
        <div className="archivo" style={{ fontSize: 10, letterSpacing: "0.32em", color: "rgba(255,255,255,.7)", marginTop: 4, fontWeight: 700 }}>STAR&nbsp;KOI</div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <nav style={{ display: "flex", gap: 28 }}>
      {NAV.map((it, i) => (
        <Link key={i} href={it.href} className="sk-nav-link"
          style={{ color: "rgba(255,255,255,.82)", textDecoration: "none", fontSize: 13.5, fontWeight: 500, letterSpacing: ".02em", ["--accent" as any]: palette.accent }}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}

function Arrow({ color = "#fff" }: any) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
      <path d="M2 7h9.5M7.5 3l4 4-4 4" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CTAButtons() {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
      <Link href="/brand/brief" className="sk-btn"
        style={{
          background: palette.accent, color: "#fff",
          padding: "16px 26px", borderRadius: 999,
          fontSize: 15, fontWeight: 700, textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 10,
          boxShadow: `0 8px 30px -8px ${palette.accent}cc`,
        }}>
        <span>品牌 · 发布需求</span>
        <Arrow color="#fff" />
      </Link>
      <Link href="/onboarding" className="sk-btn"
        style={{
          background: "rgba(255,255,255,.06)", color: "#fff",
          padding: "15px 25px", borderRadius: 999,
          fontSize: 15, fontWeight: 600, textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 10,
          border: "1px solid rgba(255,255,255,.22)",
        }}>
        <span>达人 · 一键入驻</span>
        <Arrow color="#fff" />
      </Link>
    </div>
  );
}

function RightIconStack() {
  const icons = [
    { svg: <path d="M12 2c4 0 7 3 7 7 0 5-7 13-7 13S5 14 5 9c0-4 3-7 7-7zm0 5a2 2 0 100 4 2 2 0 000-4z" stroke="#fff" strokeWidth="1.4" fill="none" />, label: "上海 · 静安" },
    { svg: <g><circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="1.4" fill="none" /><path d="M12 3v9l6 4" stroke={palette.accent} strokeWidth="1.6" fill="none" /></g>, label: "AI 闭环 · T+3" },
    { svg: <g><path d="M8 4h8v3a4 4 0 01-4 4 4 4 0 01-4-4V4z" stroke="#fff" strokeWidth="1.4" fill="none" /><path d="M16 4h3v2a3 3 0 01-3 3M8 4H5v2a3 3 0 003 3" stroke="#fff" strokeWidth="1.4" fill="none" /><path d="M10 14v3h4v-3M7 21h10" stroke="#fff" strokeWidth="1.4" fill="none" /></g>, label: "12 位奥运冠军" },
  ];
  return (
    <div style={{ position: "absolute", right: 26, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 22, zIndex: 5 }}>
      {icons.map((it, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }} title={it.label}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>{it.svg}</svg>
        </div>
      ))}
    </div>
  );
}

function Dot({ delay = 0 }: any) {
  const id = String(delay).replace(".", "_");
  return (
    <>
      <style>{`@keyframes sk-dot-${id} { 0%,80%,100%{transform:translateY(0);opacity:.4} 40%{transform:translateY(-4px);opacity:1} }`}</style>
      <span style={{
        width: 6, height: 6, borderRadius: 3, background: "#fff",
        display: "inline-block",
        animation: `sk-dot-${id} 1.2s infinite ease-in-out`,
        animationDelay: `${delay}s`,
      }} />
    </>
  );
}

/* ───────── AI chat bubble ──────── */
function AIChat() {
  const [idx, setIdx] = useState(0);
  const scene = AI_SCENES[idx];
  const { phase, userText, botLines, currentBotLine } = useTypewriter(scene, true);

  useEffect(() => {
    if (phase !== 3) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % AI_SCENES.length), 3400);
    return () => clearTimeout(t);
  }, [phase, idx]);

  const sideLabel = scene.side === "brand" ? "品牌" : "达人";
  const sideColor = scene.side === "brand" ? palette.accent : "#9ad6ff";

  return (
    <div className="sk-glass sk-popin" key={idx} style={{
      width: 380, borderRadius: 22, padding: "16px 18px 14px",
      boxShadow: "0 30px 80px -30px rgba(0,0,0,.7)",
      position: "relative",
    }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: palette.accent, boxShadow: `0 0 12px ${palette.accent}` }} />
          <span className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.7)", letterSpacing: ".14em" }}>STAR&nbsp;KOI&nbsp;·&nbsp;AGENT</span>
        </div>
        <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.45)" }}>{String(idx + 1).padStart(2, "0")} / {String(AI_SCENES.length).padStart(2, "0")}</span>
      </div>

      {/* user line */}
      <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
        <div style={{
          flex: "0 0 auto",
          padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700,
          background: sideColor + "22", color: sideColor, letterSpacing: ".06em",
          border: `1px solid ${sideColor}55`,
        }}>{sideLabel}</div>
        <div style={{ fontSize: 14, lineHeight: 1.55, color: "#fff", flex: 1, minHeight: 22 }}>
          {userText}
          {phase === 0 && <span className="sk-caret" style={{ color: "#fff" }} />}
        </div>
      </div>

      {/* divider */}
      <div style={{ height: 1, background: "rgba(255,255,255,.08)", margin: "6px 0 12px" }} />

      {/* bot */}
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{
          flex: "0 0 auto",
          width: 26, height: 26, borderRadius: 7,
          background: `linear-gradient(135deg, ${palette.accent}, ${palette.pop})`,
          display: "grid", placeItems: "center",
          color: "#fff", fontWeight: 900, fontSize: 11, fontFamily: "Archivo Black",
          boxShadow: `0 6px 20px -6px ${palette.accent}aa`,
        }}>SK</div>
        <div style={{ flex: 1, minHeight: 80 }}>
          {phase === 1 && (
            <div style={{ display: "flex", gap: 4, alignItems: "center", height: 22 }}>
              <Dot delay={0} /><Dot delay={0.15} /><Dot delay={0.3} />
            </div>
          )}
          {botLines.map((line, i) => (
            <div key={i} style={{ fontSize: 13.5, lineHeight: 1.55, color: "#fff", marginBottom: 4, fontWeight: i === botLines.length - 1 && phase === 3 ? 600 : 500 }}>
              {line}
            </div>
          ))}
          {phase === 2 && (
            <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "#fff", fontWeight: 500 }}>
              {currentBotLine}
              <span className="sk-caret" style={{ color: palette.accent }} />
            </div>
          )}
        </div>
      </div>

      {/* footer pipeline */}
      <div style={{ display: "flex", gap: 6, marginTop: 16, alignItems: "center" }}>
        {["撮合", "提案", "履约", "复盘"].map((s, i) => {
          const active = (phase === 3 ? 4 : phase === 2 ? Math.min(botLines.length + 1, 4) : phase === 1 ? 1 : 0) > i;
          return (
            <span key={s} style={{ display: "contents" }}>
              <div style={{
                fontSize: 10.5, padding: "3px 8px", borderRadius: 4,
                background: active ? palette.accent + "26" : "rgba(255,255,255,.05)",
                color: active ? palette.accent : "rgba(255,255,255,.45)",
                border: `1px solid ${active ? palette.accent + "66" : "rgba(255,255,255,.08)"}`,
                fontWeight: 600, letterSpacing: ".06em",
                transition: "all .25s ease",
              }}>{s}</div>
              {i < 3 && <div style={{ flex: 1, height: 1, background: active ? palette.accent + "66" : "rgba(255,255,255,.1)" }} />}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Athletes marquee ───── */
function AthletesMarquee() {
  const list = [...ATHLETES, ...ATHLETES]; // doubled for seamless loop
  return (
    <div style={{
      position: "relative", overflow: "hidden",
      borderTop: "1px solid rgba(255,255,255,.10)",
      borderBottom: "1px solid rgba(255,255,255,.10)",
      background: "rgba(0,0,0,.25)",
    }}>
      <div className="sk-marquee-track" style={{ display: "flex", gap: 0, whiteSpace: "nowrap", width: "max-content" }}>
        {list.map((a, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "10px 22px", gap: 12, borderRight: "1px solid rgba(255,255,255,.08)" }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: palette.accent, flex: "0 0 auto" }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{a.name}</span>
            <span style={{ fontSize: 11.5, color: "rgba(255,255,255,.55)" }}>{a.tag}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", inset: "0 auto 0 0", width: 100, background: `linear-gradient(90deg, ${palette.deep}, transparent)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: "0 0 0 auto", width: 100, background: `linear-gradient(-90deg, ${palette.deep}, transparent)`, pointerEvents: "none" }} />
    </div>
  );
}

/* tiny platform glyph */
function PlatformGlyph({ k, color }: any) {
  const c = "#fff";
  switch (k) {
    case "rednote":
      return <svg width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill={color} /><text x="12" y="16" fontSize="10" fontWeight="900" fill={palette.deep} textAnchor="middle" fontFamily="Archivo Black">小</text></svg>;
    case "douyin":
      return <svg width="14" height="14" viewBox="0 0 24 24"><path d="M14 3v9.5a3.5 3.5 0 11-3.5-3.5" stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M14 3c.5 2.5 2.5 4.5 5 5" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" /></svg>;
    case "weixin":
      return <svg width="14" height="14" viewBox="0 0 24 24"><circle cx="9" cy="10" r="6" stroke={c} strokeWidth="1.6" fill="none" /><circle cx="16" cy="14" r="5" stroke={color} strokeWidth="1.6" fill="none" /></svg>;
    case "bilibili":
      return <svg width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="3" stroke={c} strokeWidth="1.6" fill="none" /><path d="M7 4l3 3M17 4l-3 3" stroke={c} strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="14" r="1" fill={color} /><circle cx="15" cy="14" r="1" fill={color} /></svg>;
    case "tiktok":
      return <svg width="14" height="14" viewBox="0 0 24 24"><path d="M14 3v9.5a3.5 3.5 0 11-3.5-3.5" stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" /><path d="M14 3c.4 2.4 2.4 4.4 4.8 4.8" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>;
    case "instagram":
      return <svg width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" stroke={c} strokeWidth="1.6" fill="none" /><circle cx="12" cy="12" r="4" stroke={c} strokeWidth="1.6" fill="none" /><circle cx="17" cy="7" r="1" fill={color} /></svg>;
    case "youtube":
      return <svg width="14" height="14" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="3" fill={color} /><path d="M10 9l5 3-5 3z" fill={palette.deep} /></svg>;
    case "x":
      return <svg width="14" height="14" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></svg>;
    default: return null;
  }
}

/* ───────── Stats + platforms bottom strip ──────── */
function BottomStrip() {
  return (
    <div style={{ position: "relative", padding: "26px 56px 22px", background: "linear-gradient(0deg, rgba(0,0,0,.55), transparent)" }}>
      <div className="sk-ruler-tall" style={{ height: 14, width: "100%", marginBottom: 22, opacity: .7 }} />

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.6fr", gap: 40, alignItems: "end" }}>
        {/* stats */}
        <div style={{ display: "flex", gap: 36 }}>
          {STATS.map((s, i) => (
            <div key={i}>
              <div className="archivo-black" style={{ fontSize: 38, lineHeight: 1, color: "#fff", letterSpacing: "-.02em" }}>{s.num}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginTop: 6, letterSpacing: ".04em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* platforms */}
        <div>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".22em", color: "rgba(255,255,255,.45)", marginBottom: 12 }}>
            COVERAGE · 全平台覆盖
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {PLATFORMS.map((p) => (
              <div key={p.key} className="sk-chip" style={{
                padding: "7px 12px",
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: 999,
                display: "inline-flex", alignItems: "center", gap: 8,
              }}>
                <PlatformGlyph k={p.key} color={palette.accent} />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "#fff" }}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Big wavy line over headline ──────── */
function WavyAccent({ color }: any) {
  return (
    <svg viewBox="0 0 800 220" preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} aria-hidden>
      <path d="M-10 130 C 90 40, 160 220, 260 140 S 460 30, 560 130 S 760 230, 820 110"
        stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function TrustItem({ icon, label }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,.7)" }}>
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>{icon}</svg>
      <span style={{ fontSize: 12.5, fontWeight: 500 }}>{label}</span>
    </div>
  );
}

/* ───────── Main Hero ───────── */
export default function Hero() {
  // split headline accent word out, draw the pop-color square behind it
  const renderLine = (line: string) => {
    if (!head.accentWord || !line.includes(head.accentWord)) return <span>{line}</span>;
    const [a, b] = line.split(head.accentWord);
    return (
      <span>
        {a}
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ position: "relative", zIndex: 2 }}>{head.accentWord}</span>
          <span style={{ position: "absolute", left: "-0.06em", bottom: "0.10em", width: ".18em", height: ".18em", background: palette.pop, zIndex: 1 }} />
        </span>
        {b}
      </span>
    );
  };

  return (
    <div className="sk-grain" style={{
      position: "relative", minHeight: "100vh",
      background: `linear-gradient(135deg, ${palette.deep} 0%, ${palette.deep2} 100%)`,
      color: "#fff", display: "flex", flexDirection: "column", overflow: "hidden",
      fontFamily: '"Noto Sans SC", system-ui, sans-serif',
    }}>
      {/* background image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div className="sk-kenburns" style={{ position: "absolute", inset: 0, backgroundImage: `url(${bg.url})`, backgroundSize: "cover", backgroundPosition: "center right" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(95deg, ${palette.deep} 0%, ${palette.deep}f0 35%, ${palette.deep}80 55%, ${palette.deep}30 80%, ${palette.deep}55 100%)` }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, transparent 18%, transparent 70%, rgba(0,0,0,.7) 100%)" }} />
        <div className="sk-glow" style={{ position: "absolute", inset: 0 }} />
      </div>

      {/* Nav */}
      <header style={{ position: "relative", zIndex: 4, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 56px 18px" }}>
        <Link href="/map" style={{ textDecoration: "none" }}><Logo /></Link>
        <Nav />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.5)", letterSpacing: ".22em" }}>ZH / EN</span>
          <Link href="/map" style={{ color: "rgba(255,255,255,.85)", fontSize: 13, fontWeight: 500, textDecoration: "none" }}>登录</Link>
          <Link href="/onboarding" className="sk-btn" style={{ background: "#fff", color: palette.deep, padding: "9px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>免费开始 →</Link>
        </div>
      </header>

      {/* Athletes marquee */}
      <div style={{ position: "relative", zIndex: 3 }}>
        <AthletesMarquee />
      </div>

      {/* Main hero content */}
      <main style={{ position: "relative", zIndex: 2, flex: 1, display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 40, padding: "60px 56px 30px", alignItems: "center" }}>
        {/* LEFT */}
        <div style={{ position: "relative", maxWidth: 820 }}>
          {/* eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
            <span style={{ width: 28, height: 1, background: palette.accent }} />
            <span className="mono" style={{ fontSize: 11.5, letterSpacing: ".24em", color: palette.accent, fontWeight: 600 }}>
              {head.eyebrow.toUpperCase()}
            </span>
          </div>

          {/* headline */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: "-30px -10px -20px -20px", opacity: .85 }}>
              <WavyAccent color={palette.line} />
            </div>
            <h1 className="archivo" style={{
              position: "relative", margin: 0,
              fontSize: "clamp(64px, 8.2vw, 132px)", lineHeight: 0.95,
              fontWeight: 900, letterSpacing: "-0.035em", color: "#fff",
              textShadow: "0 4px 40px rgba(0,0,0,.4)",
            }}>
              {head.lines.map((line, i) => (
                <div key={i} style={{ display: "block" }}>{renderLine(line)}</div>
              ))}
            </h1>
          </div>

          {/* sub */}
          <p style={{ marginTop: 28, marginBottom: 36, maxWidth: 580, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,.78)", fontWeight: 400 }}>
            {head.sub}
          </p>

          {/* CTA */}
          <CTAButtons />

          {/* trust row */}
          <div style={{ display: "flex", gap: 22, marginTop: 28, flexWrap: "wrap", alignItems: "center" }}>
            <TrustItem icon={<path d="M12 2l9 4v6c0 5-3.5 8.5-9 10-5.5-1.5-9-5-9-10V6l9-4z" stroke="currentColor" strokeWidth="1.4" fill="none" />} label="资金托管 · 银联清算" />
            <TrustItem icon={<path d="M3 12l5 5L21 4" stroke="currentColor" strokeWidth="1.6" fill="none" />} label="品牌安全审核" />
            <TrustItem icon={<g><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.4" fill="none" /></g>} label="T+3 结算" />
          </div>
        </div>

        {/* RIGHT: AI chat + meta */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-end", paddingRight: 48 }}>
          <div style={{ alignSelf: "flex-end", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 6, height: 6, background: palette.pop }} />
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: ".22em", color: "rgba(255,255,255,.6)" }}>{bg.label}</span>
          </div>

          <AIChat />

          <div style={{ alignSelf: "flex-end", textAlign: "right", marginTop: -4 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: ".24em", color: "rgba(255,255,255,.45)" }}>FEATURED</div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.88)", marginTop: 4, fontWeight: 600 }}>{bg.caption}</div>
          </div>
        </div>

        <RightIconStack />
      </main>

      {/* bottom strip */}
      <BottomStrip />
    </div>
  );
}
