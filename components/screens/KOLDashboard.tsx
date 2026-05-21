import { SK, I, Sidebar, Topbar, AICopilot, Tag, MatchScore, BrandMark, SectionHead, Chip } from "@/components/sk";

const KOL_NAV = [
  { key: "dash", label: "工作台", icon: I.dashboard },
  { key: "inbox", label: "机会广场", icon: I.inbox, badge: 14 },
  { key: "deals", label: "履约中心", icon: I.deals, badge: 4 },
  { key: "assets", label: "内容资产", icon: I.brief },
  { key: "earn", label: "收益", icon: I.wallet },
  { key: "profile", label: "我的档案", icon: I.profile },
  { key: "setting", label: "设置", icon: I.settings },
];
const KOL_ACCOUNT = { name: "张嘉豪", handle: "TALENT-ZJH-2018", initials: "ZJ", color: "#0e1a26" };

export function KOLDashboard() {
  const opportunities = [
    { brand: "Lululemon", bmark: "LL", bcolor: "#a30f1a", title: "「LIVE THE NOW」冬训上身 · 联投", brief: "邀请 1–2 位单板/野雪达人参与冬训系列，2 个月窗口，要求小红书图文 + 抖音短视频。", score: 96, est: "¥180k–240k", deadline: "12/02", vibe: "档期吻合 · 品牌价值观一致", ai: "AI 已为你拟好议价话术 → 建议报价 ¥220k", hot: true, status: "新机会" },
    { brand: "Burton", bmark: "B", bcolor: "#0e1a26", title: "WINTER 2026 · 单板新品代言", brief: "全球冬季新品系列，要求 TikTok + Instagram 出海，2 条短视频 + 1 场直播。", score: 92, est: "¥160k–220k", deadline: "12/08", vibe: "国际曝光 · 涨粉机会", ai: "出海机会 · AI 已为你生成中英双语提案", status: "需要响应" },
    { brand: "Arc'teryx", bmark: "A", bcolor: "#1f3a2e", title: "户外山地 · 春季宣发", brief: "高山徒步+轻越野组合内容，B 站长视频 + 小红书图文，3 月上线。", score: 78, est: "¥80k–120k", deadline: "12/15", vibe: "品类略偏 · 内容自由度高", ai: "类目相关性 78 · 是否扩展接活范围？", status: "可考虑" },
    { brand: "可隆", bmark: "K", bcolor: "#c54d00", title: "冬季城市户外 · 韩国出海", brief: "韩国市场首发，要求 Ins + TikTok 输出，本地团队对接。", score: 71, est: "¥60k–90k", deadline: "11/30", vibe: "韩国市场 · 跨境签约", ai: "档期与 LL 冲突 · 不建议同期", status: "档期冲突" },
  ];
  const aiItems = [
    { time: "刚刚", tag: "WIN", tone: "ok", text: "Arc'teryx 的合作 AI 已为你争取到 ¥150k → ¥182k（+21%）。合同已待你签字。", action: "查看合同", actionAlt: "晚些再说" },
    { time: "15 分钟前", tag: "MATCH", tone: "accent", text: "Lululemon「LIVE THE NOW」是你近 90 天匹配度最高的合作（96）。AI 建议优先接洽。", action: "AI 帮我谈" },
    { time: "1 小时前", tag: "BRIEF", tone: "accent", text: "你「雪山片」短视频在小红书评论区高频出现「这件外套链接呢」——AI 建议下次合作前置 5 秒挂链。" },
    { time: "今天上午", tag: "RISK", tone: "warn", text: "12/15 有 2 个档期冲突（LL 直播 / 可隆 拍摄）。AI 建议先确认 LL，原因：单价 +¥40k。", action: "看冲突详情" },
  ];

  return (
    <div style={{ width: 1440, height: 900, display: "flex", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden" }}>
      <Sidebar items={KOL_NAV} active="dash" role="talent" account={KOL_ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["工作台", "我的机会"]} status={{ text: "在线 · 接活中", bg: SK.ok, fg: "#fff" }}
          action={<button style={{ background: "transparent", color: SK.ink, border: `1px solid ${SK.line}`, padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>本月排期 · 12 / 31</button>} />

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <div style={{ flex: 1, padding: "20px 24px 0", display: "flex", flexDirection: "column", gap: 16, overflow: "hidden" }}>
            <div style={{ background: "#0e1a26", borderRadius: 14, padding: "18px 22px", color: "#fff", display: "flex", alignItems: "center", gap: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=2000&q=70&auto=format)", backgroundSize: "cover", backgroundPosition: "center 30%", opacity: 0.32, maskImage: "linear-gradient(90deg, transparent 0%, transparent 30%, #000 90%)" }} />
              <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, zIndex: 1 }}>
                <div style={{ width: 64, height: 64, borderRadius: 14, background: "linear-gradient(135deg, #ee6c3a, #f5e500)", display: "grid", placeItems: "center", color: "#0e1a26", fontSize: 22, fontWeight: 900, fontFamily: "Archivo Black" }}>张</div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <h1 className="archivo" style={{ margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: "-.02em" }}>张嘉豪</h1>
                    <Tag tone="pop" solid>FIS 亚洲第一</Tag>
                    <Tag tone="accent">认证达人</Tag>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,.7)", marginTop: 4 }}>单板滑雪 · 野雪 · 户外 · 上海签约</div>
                </div>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ display: "flex", gap: 22, position: "relative", zIndex: 1 }}>
                <DarkKPI v="28.4M" k="全网粉丝" />
                <DarkKPI v="14" k="本月新机会" sub="+5 较上周" />
                <DarkKPI v="¥186K" k="待结算" sub="T+3 · 自动" accent />
                <DarkKPI v="96%" k="履约准时率" />
              </div>
            </div>

            <section style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minHeight: 0 }}>
              <SectionHead title="机会收件箱 · AI 已为你排序" subtitle="按匹配度、档期可行性、AI 估值综合排序 · 滑动查看 14 个"
                right={
                  <div style={{ display: "flex", gap: 6 }}>
                    <Chip active>智能 14</Chip><Chip>头部 4</Chip><Chip>新晋 6</Chip><Chip>出海 3</Chip>
                  </div>
                } />
              <div style={{ display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
                {opportunities.map((o, i) => <OpportunityCard key={i} o={o} />)}
              </div>
            </section>
          </div>

          <AICopilot role="talent" items={aiItems} suggestions={["让 AI 帮我谈 LL", "帮我拒绝 可隆", "本月收益预测", "拍摄日历"]} contextLabel="张嘉豪 · 达人视角" />
        </div>
      </div>
    </div>
  );
}

function DarkKPI({ v, k, sub, accent }: any) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 9.5, color: "rgba(255,255,255,.5)", letterSpacing: ".18em", fontWeight: 600 }}>{k.toUpperCase()}</div>
      <div className="archivo" style={{ fontSize: 24, fontWeight: 900, color: accent ? SK.pop : "#fff", letterSpacing: "-.02em", lineHeight: 1.1, marginTop: 3 }}>{v}</div>
      {sub && <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)", marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function OpportunityCard({ o }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${o.hot ? SK.accent : SK.line}`, borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 14, position: "relative" }}>
      <BrandMark name={o.bmark} color={o.bcolor} size={44} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {o.hot && (
            <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: ".1em", padding: "2px 7px", background: SK.accent, color: "#0e1a26", borderRadius: 4 }}>AI · 强烈推荐</span>
          )}
          <span style={{ fontSize: 13, fontWeight: 700, color: SK.ink }}>{o.brand}</span>
          <span style={{ fontSize: 13, fontWeight: 800, color: SK.ink }}>· {o.title}</span>
          <Tag tone={o.status === "新机会" ? "accent" : o.status === "需要响应" ? "warn" : "ink"}>{o.status}</Tag>
          <span style={{ color: SK.ink3, fontSize: 11 }}>截止 {o.deadline}</span>
        </div>
        <div style={{ fontSize: 11.5, color: SK.ink2, marginTop: 5, lineHeight: 1.55, maxWidth: 580 }}>{o.brief}</div>
        <div style={{ marginTop: 7, background: "#eef0fb", border: `1px solid #C1C2F3`, borderRadius: 6, padding: "5px 9px", display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ color: SK.accent }}>{I.spark}</span>
          <span style={{ fontSize: 11.5, color: SK.ink, fontWeight: 600 }}>{o.ai}</span>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".14em" }}>AI 估价</div>
        <div className="archivo" style={{ fontSize: 16, fontWeight: 900, color: SK.ink, letterSpacing: "-.01em" }}>{o.est}</div>
        <div style={{ fontSize: 10.5, color: SK.ink3, marginTop: 2 }}>{o.vibe}</div>
      </div>
      <MatchScore value={o.score} size={44} />
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <button style={{ background: SK.accent, color: "#0e1a26", border: "none", padding: "7px 12px", borderRadius: 7, fontSize: 11.5, fontWeight: 800, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 5 }}>{I.spark}<span>让 AI 谈</span></button>
        <button style={{ background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}`, padding: "6px 12px", borderRadius: 7, fontSize: 11, fontWeight: 600 }}>查看 brief</button>
      </div>
    </div>
  );
}
