// components/sk.tsx — STAR KOI shared palette, icons, chrome & primitives
import { Fragment } from "react";
import Link from "next/link";

export const SK = {
  bg: "#f3f5fa",
  panel: "#ffffff",
  panelAlt: "#eceefa",
  ink: "#0a1a28",
  ink2: "#2e4a64",
  ink3: "#7888a0",
  line: "#dde0ee",
  line2: "#ebedf5",
  accent: "#09638A",
  accentSoft: "#d6e7f0",
  pop: "#B56DB8",
  popSoft: "#C1C2F3",
  ok: "#1f8a64",
  warn: "#c47a06",
  danger: "#c4424c",
  blue: "#4a6fd0",
  deep: "#0a1a28",
};

/* sidebar nav key -> real route (per role) so the demo navigates for real */
const NAV_ROUTES: any = {
  brand: { dash: "/brand/dashboard", brief: "/brand/brief", find: "/brand/library", data: "/brand/recap" },
  talent: { dash: "/talent/dashboard", deals: "/talent/deal-room" },
};

/* ───────── Icons ───────── */
export const I: any = {
  dashboard: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="12" y="3" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="12" y="12" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6"/></svg>,
  brief: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  search: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6"/><path d="M21 21l-4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  deals: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-6 9 6v11a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  chart: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M8 15l3-4 4 2 5-7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round"/></svg>,
  wallet: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M3 10h18" stroke="currentColor" strokeWidth="1.6"/><circle cx="16" cy="14" r="1.4" fill="currentColor"/></svg>,
  inbox: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v12l-3 4H7l-3-4V4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M4 13h5l1 2h4l1-2h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  profile: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6"/><path d="M4 21c1-4.5 5-7 8-7s7 2.5 8 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  bell: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15L6 16z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M10 20a2 2 0 004 0" stroke="currentColor" strokeWidth="1.6"/></svg>,
  settings: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6"/><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1A2 2 0 114.4 17l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 110-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8L4.2 7.2A2 2 0 117 4.4l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 114 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1A2 2 0 0119.6 7l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 110 4h-.1a1.6 1.6 0 00-1.5 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
  send: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 11l18-8-8 18-2-8-8-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  spark: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="currentColor"/></svg>,
  bolt: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor"/></svg>,
  check: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  arrow: <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  down: <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  plus: <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  filter: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  shield: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3l9 4v6c0 5-3.5 8.5-9 10-5.5-1.5-9-5-9-10V7l9-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
};

/* ───────── Logo ───────── */
export function SKMark({ size = 32, dark = false }: any) {
  return (
    <img src="/assets/logo-mark.png" alt="STAR KOI"
      style={{ width: size, height: "auto", display: "block", filter: dark ? "invert(1)" : "none", userSelect: "none" }}
      draggable={false} />
  );
}

export function SKLockup({ height = 32, dark = false }: any) {
  return (
    <img src="/assets/logo-lockup-h.png" alt="星纪鲤 STAR KOI"
      style={{ height, width: "auto", display: "block", filter: dark ? "invert(1)" : "none", userSelect: "none" }}
      draggable={false} />
  );
}

/* ───────── Sidebar ───────── */
export function Sidebar({ items, active, role, account, palette = SK }: any) {
  return (
    <aside style={{ width: 220, flex: "0 0 220px", background: palette.panelAlt, borderRight: `1px solid ${palette.line}`, display: "flex", flexDirection: "column", padding: "20px 14px 16px" }}>
      <Link href="/map" style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px 18px", textDecoration: "none" }}>
        <SKMark size={30} />
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: ".04em", color: palette.ink }}>星纪鲤</div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: ".24em", color: palette.ink3, marginTop: 3, fontWeight: 700 }}>STAR&nbsp;KOI</div>
        </div>
      </Link>

      <div style={{ margin: "0 4px 14px", padding: "7px 10px", borderRadius: 8, background: role === "brand" ? "#0e1a26" : palette.accent, color: role === "brand" ? "#fff" : "#0e1a26", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, fontWeight: 700, letterSpacing: ".06em" }}>
        <span>{role === "brand" ? "BRAND · 品牌方" : "TALENT · 运动达人"}</span>
        <span className="mono" style={{ fontSize: 9, opacity: .65 }}>{role === "brand" ? "B" : "T"}</span>
      </div>

      <div className="mono" style={{ fontSize: 9, letterSpacing: ".2em", color: palette.ink3, padding: "10px 8px 6px", fontWeight: 600 }}>WORKSPACE</div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {items.map((it: any) => {
          const href = NAV_ROUTES[role] && NAV_ROUTES[role][it.key];
          const navStyle: any = {
            display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8,
            color: it.key === active ? palette.ink : palette.ink2,
            background: it.key === active ? "#fff" : "transparent",
            border: `1px solid ${it.key === active ? palette.line : "transparent"}`,
            boxShadow: it.key === active ? "0 1px 2px rgba(0,0,0,.04)" : "none",
            textDecoration: "none", fontSize: 13, fontWeight: it.key === active ? 600 : 500,
            position: "relative", cursor: href ? "pointer" : "default",
          };
          const inner = (
            <>
              <span style={{ color: it.key === active ? palette.accent : palette.ink3 }}>{it.icon}</span>
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.badge && (
                <span style={{ fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 999, background: palette.accent, color: "#fff" }}>{it.badge}</span>
              )}
            </>
          );
          return href
            ? <Link key={it.key} href={href} style={navStyle}>{inner}</Link>
            : <a key={it.key} href="#" style={navStyle}>{inner}</a>;
        })}
      </nav>

      <div style={{ flex: 1 }} />

      <div style={{ padding: "10px 10px", borderRadius: 10, background: "#fff", border: `1px solid ${palette.line}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: account.color, display: "grid", placeItems: "center", color: "#fff", fontSize: 12, fontWeight: 800, fontFamily: "Archivo Black" }}>{account.initials}</div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: palette.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{account.name}</div>
          <div className="mono" style={{ fontSize: 9.5, color: palette.ink3, letterSpacing: ".08em" }}>{account.handle}</div>
        </div>
        <span style={{ color: palette.ink3 }}>{I.down}</span>
      </div>
    </aside>
  );
}

/* ───────── Topbar ───────── */
export function Topbar({ crumbs = [], status, action }: any) {
  return (
    <header style={{ height: 56, borderBottom: `1px solid ${SK.line}`, display: "flex", alignItems: "center", padding: "0 24px", background: SK.panel, gap: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {crumbs.map((c: any, i: number) => (
          <Fragment key={i}>
            {i > 0 && <span style={{ color: SK.ink3 }}>/</span>}
            <span style={{ fontSize: 13.5, fontWeight: i === crumbs.length - 1 ? 700 : 500, color: i === crumbs.length - 1 ? SK.ink : SK.ink2 }}>{c}</span>
          </Fragment>
        ))}
        {status && (
          <span style={{ marginLeft: 10, padding: "2px 8px", borderRadius: 4, background: status.bg, color: status.fg, fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em" }}>{status.text}</span>
        )}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: SK.panelAlt, border: `1px solid ${SK.line}`, borderRadius: 8, width: 280, color: SK.ink3 }}>
        {I.search}
        <span style={{ fontSize: 12.5 }}>搜索达人 / 品牌 / 合作单号</span>
        <span style={{ flex: 1 }} />
        <span className="mono" style={{ fontSize: 10, padding: "1px 5px", border: `1px solid ${SK.line}`, borderRadius: 3 }}>⌘K</span>
      </div>
      {action}
      <button style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${SK.line}`, background: SK.panel, color: SK.ink2, display: "grid", placeItems: "center", position: "relative" }}>
        {I.bell}
        <span style={{ position: "absolute", top: 6, right: 7, width: 7, height: 7, borderRadius: 4, background: SK.accent, border: "2px solid #fff" }} />
      </button>
    </header>
  );
}

/* ───────── AI Copilot rail ───────── */
export function AICopilot({ role, items, suggestions, contextLabel }: any) {
  return (
    <aside style={{ width: 320, flex: "0 0 320px", borderLeft: `1px solid ${SK.line}`, background: SK.panelAlt, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: "16px 18px 14px", borderBottom: `1px solid ${SK.line}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${SK.accent}, ${SK.pop})`, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 11, fontFamily: "Archivo Black" }}>SK</div>
        <div style={{ flex: 1, lineHeight: 1.1 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: SK.ink }}>AI 经纪人</div>
          <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".14em", marginTop: 3 }}>{contextLabel || "ALWAYS ON · 实时撮合"}</div>
        </div>
        <span style={{ width: 8, height: 8, borderRadius: 4, background: SK.ok, boxShadow: `0 0 8px ${SK.ok}` }} />
      </div>

      <div style={{ padding: "12px 14px", overflow: "hidden", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".2em", color: SK.ink3, padding: "2px 4px", fontWeight: 600 }}>MOMENTS · 刚刚发生</div>
        {items.map((it: any, i: number) => (
          <div key={i} style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 10, padding: "10px 12px", position: "relative" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
              <span style={{ color: it.tone === "warn" ? SK.warn : it.tone === "ok" ? SK.ok : SK.accent }}>{it.tone === "warn" ? I.bolt : it.tone === "ok" ? I.check : I.spark}</span>
              <span className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".1em" }}>{it.time}</span>
              <span style={{ flex: 1 }} />
              <span className="mono" style={{ fontSize: 9.5, color: SK.ink3 }}>{it.tag}</span>
            </div>
            <div style={{ fontSize: 12.5, lineHeight: 1.55, color: SK.ink, fontWeight: 500 }}>{it.text}</div>
            {it.action && (
              <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                <button style={{ fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 6, background: SK.ink, color: "#fff", border: "none" }}>{it.action}</button>
                {it.actionAlt && (
                  <button style={{ fontSize: 11, fontWeight: 600, padding: "5px 10px", borderRadius: 6, background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}` }}>{it.actionAlt}</button>
                )}
              </div>
            )}
          </div>
        ))}

        {suggestions && (
          <>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".2em", color: SK.ink3, padding: "8px 4px 0", fontWeight: 600 }}>QUICK ACTIONS · 让 AI 帮你</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {suggestions.map((s: any, i: number) => (
                <button key={i} style={{ fontSize: 11.5, fontWeight: 500, padding: "6px 10px", borderRadius: 999, background: SK.panel, color: SK.ink2, border: `1px solid ${SK.line}` }}>{s}</button>
              ))}
            </div>
          </>
        )}
      </div>

      <div style={{ padding: "12px 14px 14px", borderTop: `1px solid ${SK.line}` }}>
        <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
          <input style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: 12.5, color: SK.ink, fontFamily: "inherit" }} placeholder={role === "brand" ? "让 AI 经纪人帮你撮合、谈价、起草合同…" : "让 AI 经纪人帮你谈价、安排档期、复盘内容…"} defaultValue="" />
          <button style={{ background: SK.ink, color: "#fff", border: "none", width: 28, height: 28, borderRadius: 7, display: "grid", placeItems: "center" }}>{I.send}</button>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".12em" }}>AI · 已读 100% 流程 · 资金托管中</span>
          <span className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".08em" }}>v.26.3</span>
        </div>
      </div>
    </aside>
  );
}

/* ───────── Primitives ───────── */
export function Avatar({ name, color, size = 36, square }: any) {
  const initials = name.length === 1 ? name : (name.slice(0, 1) + (name.length > 1 ? name.slice(1, 2) : ""));
  return (
    <div style={{ width: size, height: size, borderRadius: square ? 6 : size / 2, background: color, display: "grid", placeItems: "center", color: "#fff", fontSize: size * 0.34, fontWeight: 800, fontFamily: "Archivo Black", flex: "0 0 auto" }}>{initials}</div>
  );
}

export function BrandMark({ name, color = SK.ink, size = 32 }: any) {
  return (
    <div style={{ width: size, height: size, borderRadius: 6, background: color, display: "grid", placeItems: "center", color: "#fff", fontSize: size * 0.42, fontWeight: 800, fontFamily: "Archivo Black", flex: "0 0 auto", letterSpacing: "-.02em" }}>{name}</div>
  );
}

export function StatusDot({ tone = "ok" }: any) {
  const c = tone === "ok" ? SK.ok : tone === "warn" ? SK.warn : tone === "danger" ? SK.danger : SK.ink3;
  return <span style={{ width: 7, height: 7, borderRadius: 4, background: c, display: "inline-block", boxShadow: `0 0 6px ${c}66` }} />;
}

export function Tag({ children, tone = "ink", solid }: any) {
  const colors: any = {
    accent: { fg: SK.accent, bg: SK.accentSoft, bd: "#b8d2e0" },
    ink: { fg: SK.ink, bg: "#eef0f6", bd: "#dde0ee" },
    ok: { fg: "#0c6b54", bg: "#dff5ec", bd: "#a9e3cd" },
    warn: { fg: "#7a3f06", bg: "#f6eef7", bd: "#dec4e3" },
    pop: { fg: "#5e3a73", bg: SK.popSoft, bd: "#a09cd8" },
    blue: { fg: "#2b4cb0", bg: "#dfe5f5", bd: "#a8b6dd" },
  }[tone];
  if (solid) return (
    <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", padding: "3px 8px", borderRadius: 4, background: colors.fg, color: "#fff" }}>{children}</span>
  );
  return (
    <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: ".04em", padding: "2px 7px", borderRadius: 4, background: colors.bg, color: colors.fg, border: `1px solid ${colors.bd}` }}>{children}</span>
  );
}

export function MatchScore({ value, size = 44 }: any) {
  const c = value >= 90 ? SK.accent : value >= 75 ? SK.pop : SK.ink3;
  const r = (size - 6) / 2;
  const cir = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size, flex: "0 0 auto" }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e5ee" strokeWidth="3" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth="3" strokeDasharray={`${cir * value / 100} ${cir}`} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: size * 0.32, fontWeight: 900, color: c, fontFamily: "Archivo Black", letterSpacing: "-.02em" }}>{value}</div>
    </div>
  );
}

/* ───────── Shared layout helpers (used across screens) ───────── */
export function Panel({ title, mono, right, children }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 12, padding: "14px 16px", display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 700 }}>{mono}</div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: SK.ink, marginTop: 2 }}>{title}</div>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

export function Chip({ children, active }: any) {
  return (
    <button style={{ fontSize: 11.5, fontWeight: 600, padding: "5px 10px", borderRadius: 999, background: active ? SK.ink : "transparent", color: active ? "#fff" : SK.ink2, border: `1px solid ${active ? SK.ink : SK.line}` }}>{children}</button>
  );
}

export function SectionHead({ title, subtitle, right }: any) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 4 }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: SK.ink, letterSpacing: ".01em" }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11.5, color: SK.ink3, marginTop: 2 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

/* ───────── Full-bleed screen stage (real-app feel) ───────── */
export function ScreenStage({ title, children }: any) {
  return (
    <div style={{ minHeight: "100vh", background: "#e2e5ee", display: "flex", justifyContent: "center", alignItems: "flex-start", overflowX: "auto", paddingBottom: 76 }}>
      <div style={{ width: 1440, flex: "0 0 auto" }}>{children}</div>
    </div>
  );
}
