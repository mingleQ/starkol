import { Fragment } from "react";
import { SK, I, Sidebar, Topbar, AICopilot, Tag, Avatar, MatchScore, Chip, SectionHead } from "@/components/sk";

const BRAND_NAV = [
  { key: "dash", label: "工作台", icon: I.dashboard },
  { key: "brief", label: "发布需求", icon: I.brief, badge: "AI" },
  { key: "find", label: "达人库", icon: I.search },
  { key: "deals", label: "协作中", icon: I.deals, badge: 5 },
  { key: "data", label: "数据复盘", icon: I.chart },
  { key: "wallet", label: "资金账户", icon: I.wallet },
  { key: "setting", label: "设置", icon: I.settings },
];
const BRAND_ACCOUNT = { name: "Lululemon CN", handle: "BRAND-LL-001", initials: "LL", color: "#a30f1a" };

export function BrandDashboard() {
  const campaigns = [
    { name: "冬训上身 · 单板/越野", kol: "张嘉豪 × Lululemon", brand: "LL", progress: 65, status: "履约中", tone: "ok", due: "12/15 上线", budget: "¥240,000", timeline: ["Brief", "脚本", "拍摄", "审核", "上线", "结算"], step: 3, bg: "#0e1a26" },
    { name: "轻越野 · 春训系列", kol: "贾俄仁加 × Lululemon", brand: "LL", progress: 82, status: "内容审核", tone: "warn", due: "11/28 上线", budget: "¥180,000", timeline: ["Brief", "脚本", "拍摄", "审核", "上线", "结算"], step: 3, bg: "#2b4a2e" },
    { name: "LIVE THE NOW · 5 位达人联投", kol: "孙佳俊 + 4 位", brand: "LL", progress: 28, status: "AI 提案中", tone: "accent", due: "01/10 上线", budget: "¥820,000", timeline: ["Brief", "脚本", "拍摄", "审核", "上线", "结算"], step: 1, bg: "#3a2b4a" },
  ];
  const recoCandidates = [
    { name: "张丁月", tag: "高山滑雪 · 头部", score: 94, price: "¥120k–180k", reason: "本周价格下调 12%", color: "#3a78ff" },
    { name: "孙佳俊", tag: "游泳奥运冠军", score: 91, price: "¥180k–260k", reason: "档期 12/05 可锁", color: "#0e1a26" },
    { name: "米家和", tag: "职业高尔夫", score: 88, price: "¥80k–120k", reason: "新晋 · 性价比高", color: "#1f9d55" },
  ];
  const aiItems = [
    { time: "刚刚", tag: "INSIGHT", tone: "accent", text: "奥运冬季周期 9 天后启动，建议立刻加投「单板/越野」垂类。AI 已为你预筛 23 位档期可对接的达人。", action: "查看候选池", actionAlt: "稍后" },
    { time: "5 分钟前", tag: "PRICE", tone: "ok", text: "张丁月 的报价本周下调 12%（¥168k → ¥148k）。她过去 90 天与你品类匹配度 94。可立即锁档。", action: "立即锁定", actionAlt: "再观察" },
    { time: "12 分钟前", tag: "COMPETE", tone: "warn", text: "竞品 Arc'teryx 本周签下 范可新 · 短道速滑。建议你尽快布局 张嘉豪 / 张丁月，避免人群重叠。" },
    { time: "1 小时前", tag: "RISK", tone: "warn", text: "「冬训上身」第 2 条短视频审核未通过——AI 已自动转给达人修改，预计 24h 内重新提交。" },
  ];

  return (
    <div style={{ width: 1440, height: 900, display: "flex", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden" }}>
      <Sidebar items={BRAND_NAV} active="dash" role="brand" account={BRAND_ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["工作台", "本季度概览"]} status={{ text: "Q4 · 2026", bg: "#0e1a26", fg: "#fff" }}
          action={<button style={{ background: SK.accent, color: "#0e1a26", border: "none", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{I.plus}<span>发布新需求</span></button>} />

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <div style={{ flex: 1, padding: "22px 26px 0", overflow: "hidden", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div>
                <div className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 600 }}>TUE · 11/24 · 上海静安</div>
                <h1 className="archivo" style={{ margin: "6px 0 0", fontSize: 32, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1.1 }}>
                  早上好，Lululemon CN<span style={{ color: SK.accent }}>.</span>
                </h1>
                <div style={{ fontSize: 13, color: SK.ink2, marginTop: 6 }}>
                  AI 经纪人为你刷新了 <strong>4 条洞察</strong>、撮合了 <strong>2 个新档期</strong>、自动签发了 <strong>1 份合同</strong>。
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <KPI label="进行中合作" value="5" sub="+2 本周" />
                <KPI label="本季度预算" value="¥2.4M" sub="已用 68%" tone="warn" />
                <KPI label="综合 ROI" value="4.2×" sub="↑ 0.6" tone="ok" />
                <KPI label="签约达人池" value="87" sub="+12 本季" />
              </div>
            </div>

            <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <SectionHead title="进行中的合作" right={
                <div style={{ display: "flex", gap: 6 }}>
                  <Chip>全部 5</Chip><Chip active>履约中 2</Chip><Chip>审核 1</Chip><Chip>提案 2</Chip>
                </div>
              } />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {campaigns.map((c, i) => <CampaignCard key={i} c={c} />)}
              </div>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 14, flex: 1, minHeight: 0 }}>
              <section style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 16px", display: "flex", flexDirection: "column" }}>
                <SectionHead title="AI 推荐 · 本周可签达人" subtitle="基于品类、档期、报价、近 30 天表现" right={<span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".14em" }}>23 位候选 · 显示 3</span>} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
                  {recoCandidates.map((k, i) => <CandidateRow key={i} k={k} />)}
                </div>
                <div style={{ marginTop: "auto", paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".14em" }}>UPDATED 13:42</span>
                  <button style={{ fontSize: 12, fontWeight: 600, color: SK.ink, background: "transparent", border: `1px solid ${SK.line}`, padding: "6px 12px", borderRadius: 7, display: "flex", alignItems: "center", gap: 6 }}>查看全部候选 {I.arrow}</button>
                </div>
              </section>

              <section style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 16px" }}>
                <SectionHead title="本季度 · 内容 ROI" subtitle="每万元投放产生的曝光" />
                <RoiChart />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                  <Pill k="小红书" v="42%" c={SK.accent} />
                  <Pill k="抖音" v="28%" c="#0e1a26" />
                  <Pill k="视频号" v="18%" c={SK.blue} />
                  <Pill k="TikTok" v="12%" c={SK.ok} />
                </div>
              </section>
            </div>
          </div>

          <AICopilot role="brand" items={aiItems} suggestions={["找一位野雪达人", "复盘上月 ROI", "起草新合同", "导出本季报告"]} contextLabel="LL · 品牌方视角" />
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value, sub, tone }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, padding: "10px 14px", borderRadius: 10, minWidth: 124 }}>
      <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>{label.toUpperCase()}</div>
      <div className="archivo" style={{ fontSize: 22, fontWeight: 900, color: SK.ink, marginTop: 3, letterSpacing: "-.02em" }}>{value}</div>
      <div style={{ fontSize: 10.5, color: tone === "ok" ? SK.ok : tone === "warn" ? SK.warn : SK.ink3, marginTop: 2, fontWeight: 600 }}>{sub}</div>
    </div>
  );
}

function CampaignCard({ c }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 12, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 84, background: c.bg, position: "relative", display: "flex", alignItems: "flex-end", padding: "10px 12px", backgroundImage: `linear-gradient(135deg, ${c.bg}, ${c.bg}cc), repeating-linear-gradient(45deg, rgba(255,255,255,.04) 0 8px, transparent 8px 16px)` }}>
        <div className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.6)", letterSpacing: ".18em", position: "absolute", top: 10, left: 12 }}>CAMPAIGN</div>
        <span style={{ position: "absolute", top: 10, right: 12 }}>
          <Tag tone={c.tone === "accent" ? "accent" : c.tone === "warn" ? "warn" : "ok"} solid>{c.status}</Tag>
        </span>
        <div style={{ color: "#fff", fontSize: 15, fontWeight: 800, letterSpacing: ".01em" }}>{c.name}</div>
      </div>
      <div style={{ padding: "12px 12px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: SK.ink2 }}>{c.kol}</span>
          <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: SK.ink }}>{c.budget}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {c.timeline.map((step: string, i: number) => (
            <Fragment key={i}>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em", padding: "3px 6px", borderRadius: 4, background: i < c.step ? SK.ink : i === c.step ? SK.accent : "#e4e6f0", color: i <= c.step ? "#fff" : SK.ink3, whiteSpace: "nowrap" }}>{step}</div>
              {i < c.timeline.length - 1 && <div style={{ flex: 1, height: 1, background: i < c.step ? SK.ink : "#dde0ee" }} />}
            </Fragment>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, color: SK.ink3 }}>
          <span>预计 {c.due}</span>
          <span>{c.progress}% 完成</span>
        </div>
      </div>
    </div>
  );
}

function CandidateRow({ k }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", border: `1px solid ${SK.line}`, borderRadius: 10, background: SK.panelAlt }}>
      <Avatar name={k.name} color={k.color} size={40} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13.5, fontWeight: 800, color: SK.ink }}>{k.name}</span>
          <Tag tone="ink">{k.tag}</Tag>
        </div>
        <div style={{ fontSize: 11.5, color: SK.ink2, marginTop: 3 }}>{k.reason}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: SK.ink }}>{k.price}</div>
        <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".1em", marginTop: 2 }}>EST · 30 DAYS</div>
      </div>
      <MatchScore value={k.score} size={42} />
      <button style={{ background: SK.ink, color: "#fff", border: "none", padding: "7px 12px", borderRadius: 7, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>邀约 {I.arrow}</button>
    </div>
  );
}

function Pill({ k, v, c }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
      <span style={{ fontSize: 11, color: SK.ink2 }}>{k}</span>
      <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: SK.ink }}>{v}</span>
    </div>
  );
}

function RoiChart() {
  const data = [
    { m: "Jul", v: 3.1 }, { m: "Aug", v: 3.4 }, { m: "Sep", v: 3.6 },
    { m: "Oct", v: 4.0 }, { m: "Nov", v: 4.2 }, { m: "Dec", v: 4.5 },
  ];
  const max = 5;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 130, padding: "0 4px" }}>
        {data.map((d, i) => {
          const h = (d.v / max) * 100;
          const active = i === data.length - 2;
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div className="mono" style={{ fontSize: 10, color: active ? SK.accent : SK.ink3, fontWeight: 700, letterSpacing: ".02em" }}>{d.v}×</div>
              <div style={{ width: "100%", height: `${h}%`, background: active ? SK.accent : SK.ink, borderRadius: 3, position: "relative" }}>
                {active && <span style={{ position: "absolute", top: -3, right: -3, width: 6, height: 6, background: SK.pop }} />}
              </div>
              <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".06em" }}>{d.m}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
