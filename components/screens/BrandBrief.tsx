import { SK, I, Sidebar, Topbar, AICopilot, Tag, Avatar, MatchScore, Chip } from "@/components/sk";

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

export function BrandBrief() {
  const candidates = [
    { name: "张嘉豪", tag: "野雪 · 头部", score: 96, price: "¥220k", reason: "FIS 亚洲第一 · 内容调性吻合「LIVE THE NOW」", color: "#0e1a26", platforms: ["小红书", "抖音", "视频号"] },
    { name: "张丁月", tag: "高山滑雪 · 头部", score: 93, price: "¥168k", reason: "粉丝重叠度 38% · 价格本周下调", color: "#3a78ff", platforms: ["小红书", "抖音", "TikTok"] },
    { name: "贾俄仁加", tag: "越野跑 · 头部", score: 90, price: "¥120k", reason: "越野 → 单板 受众迁移率 24%", color: "#2bd97f", platforms: ["小红书", "视频号", "B 站"] },
    { name: "范可新", tag: "短道速滑 · 顶级", score: 87, price: "¥360k", reason: "国民度高 · 适合品牌大使", color: "#ee6c3a", platforms: ["小红书", "抖音"] },
  ];
  const aiItems = [
    { time: "实时", tag: "MATCHING", tone: "accent", text: "已扫描 3,124 位达人 · 31 位匹配 · 12 位档期可用 · 4 位强烈推荐 ⬇", action: "查看 31 位全候选" },
    { time: "刚刚", tag: "BUNDLE", tone: "ok", text: "AI 已为你生成 3 套组合方案：「冠军 + 垂腰」「全 KOC」「全网铺量」。预估 ROI 区间 3.6–4.8×。", action: "对比 3 套方案", actionAlt: "保存草稿" },
    { time: "30 秒前", tag: "PRICE", tone: "warn", text: "你的预算可触达 4 位头部。如增加 ¥80k，可锁定 范可新 · 短道速滑——竞品本周已接触。" },
  ];

  return (
    <div style={{ width: 1440, height: 900, display: "flex", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden" }}>
      <Sidebar items={BRAND_NAV} active="brief" role="brand" account={BRAND_ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["发布需求", "新建 · LL-2026-W04"]} status={{ text: "AI 实时撮合中", bg: SK.accent, fg: "#0e1a26" }}
          action={<button style={{ background: SK.ink, color: "#fff", border: "none", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{I.shield}<span>资金托管 已开启</span></button>} />

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "440px 1fr", minWidth: 0 }}>
            <div style={{ borderRight: `1px solid ${SK.line}`, padding: "20px 22px", overflow: "hidden", display: "flex", flexDirection: "column", gap: 16, background: SK.panel }}>
              <div>
                <div className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 600 }}>BRIEF · 04 / 06 已填</div>
                <h2 style={{ margin: "6px 0 0", fontSize: 22, fontWeight: 900, letterSpacing: "-.01em" }}>
                  我想找一位 <span style={{ background: SK.pop, padding: "0 4px" }}>冬季单板/越野</span> 达人
                </h2>
                <div style={{ fontSize: 12, color: SK.ink3, marginTop: 6, lineHeight: 1.6 }}>AI 经纪人会一边接收你的需求，一边实时撮合右侧候选 →</div>
              </div>

              <Field label="活动名称" value="LIVE THE NOW · 冬训上身" />
              <Field label="投放目标" chips={["品牌曝光", "种草转化", "直播带货"]} active={[0, 1]} />
              <Field label="预算区间">
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                  <span className="archivo" style={{ fontSize: 28, fontWeight: 900, color: SK.ink, letterSpacing: "-.02em" }}>¥820,000</span>
                  <span className="mono" style={{ fontSize: 11, color: SK.ink3 }}>± 15%</span>
                </div>
                <div style={{ height: 6, background: SK.line2, borderRadius: 3, marginTop: 6, position: "relative" }}>
                  <div style={{ position: "absolute", left: "12%", right: "32%", height: 6, background: SK.accent, borderRadius: 3 }} />
                  <div style={{ position: "absolute", left: "12%", top: -4, width: 14, height: 14, background: "#fff", border: `2px solid ${SK.accent}`, borderRadius: 7 }} />
                  <div style={{ position: "absolute", left: "68%", top: -4, width: 14, height: 14, background: "#fff", border: `2px solid ${SK.accent}`, borderRadius: 7 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <span className="mono" style={{ fontSize: 10, color: SK.ink3 }}>¥100k</span>
                  <span className="mono" style={{ fontSize: 10, color: SK.ink3 }}>¥1.5M</span>
                </div>
              </Field>

              <Field label="时间窗口">
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
                  <DateBox d="12" m="DEC" />
                  <span style={{ color: SK.ink3 }}>→</span>
                  <DateBox d="28" m="FEB" />
                  <span className="mono" style={{ fontSize: 11, color: SK.ink2, marginLeft: 6 }}>2 个月窗口</span>
                </div>
              </Field>

              <Field label="平台 · 内容类型">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                  {["小红书 · 图文 ×3", "小红书 · 视频 ×2", "抖音 · 短视频 ×3", "视频号 · 短视频 ×2", "直播 ×1"].map((p, i) => (
                    <span key={i} style={{ fontSize: 11, fontWeight: 600, padding: "5px 9px", borderRadius: 6, background: i < 4 ? "#0e1a26" : SK.panelAlt, color: i < 4 ? "#fff" : SK.ink2, border: `1px solid ${i < 4 ? "#0e1a26" : SK.line}` }}>{p}</span>
                  ))}
                </div>
              </Field>

              <Field label="受众标签">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                  {["女 25–35", "城市 · 一二线", "运动消费力 ↑", "瑜伽/越野 兴趣", "悦己消费"].map((p, i) => (
                    <Tag key={i} tone={i === 2 ? "accent" : "ink"}>{p}</Tag>
                  ))}
                </div>
              </Field>

              <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8 }}>
                <span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".14em" }}>AI 自动保存 · 13:42</span>
                <button style={{ background: SK.accent, color: "#0e1a26", border: "none", padding: "10px 18px", borderRadius: 8, fontSize: 13, fontWeight: 800, letterSpacing: ".02em", display: "flex", alignItems: "center", gap: 6 }}>发起提案 · 资金托管 {I.arrow}</button>
              </div>
            </div>

            <div style={{ padding: "20px 22px", overflow: "hidden", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 5, background: `linear-gradient(135deg, ${SK.accent}, ${SK.pop})`, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 9, fontFamily: "Archivo Black" }}>SK</div>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>AI 经纪人 · 实时匹配</span>
                    <Tag tone="accent" solid>LIVE</Tag>
                  </div>
                  <div style={{ fontSize: 11.5, color: SK.ink3, marginTop: 4 }}>
                    随你输入，候选会从 3,124 位达人中实时刷新 · 已扫描 <span className="mono" style={{ color: SK.ink, fontWeight: 700 }}>31 位</span>，显示 Top 4
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Chip>得分</Chip><Chip>报价</Chip><Chip>档期</Chip>
                  <button style={{ width: 30, height: 28, border: `1px solid ${SK.line}`, borderRadius: 6, background: SK.panel, display: "grid", placeItems: "center", color: SK.ink2 }}>{I.filter}</button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, overflow: "hidden" }}>
                {candidates.map((c, i) => <FullCandidateCard key={i} c={c} top={i === 0} />)}
              </div>

              <div style={{ marginTop: 4, background: "linear-gradient(180deg, #fff, #eef0fb)", border: `1px solid ${SK.line}`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: SK.accent }}>{I.spark}</span>
                  <span style={{ fontSize: 13, fontWeight: 800 }}>AI 为你生成 3 套组合方案</span>
                  <span style={{ flex: 1 }} />
                  <button style={{ fontSize: 11.5, fontWeight: 600, color: SK.ink, background: "transparent", border: `1px solid ${SK.line}`, padding: "5px 10px", borderRadius: 6 }}>全部对比</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  <BundleCard title="冠军 + 垂腰" detail="范可新 + 张嘉豪 + 2 位" roi="4.8×" cost="¥720k" hot />
                  <BundleCard title="全 KOC 铺量" detail="贾俄仁加 + 6 位垂腰" roi="3.6×" cost="¥520k" />
                  <BundleCard title="全网组合" detail="3 头部 × 4 平台" roi="4.2×" cost="¥820k" />
                </div>
              </div>
            </div>
          </div>

          <AICopilot role="brand" items={aiItems} suggestions={["改预算到 ¥1M", "加入 直播 1 场", "我要全女性达人", "导出当前 brief"]} contextLabel="LL-2026-W04 · 撮合中" />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, chips, active = [], children }: any) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>{label.toUpperCase()}</span>
        <span style={{ color: SK.ok, fontSize: 11 }}>{I.check}</span>
      </div>
      {value && <div style={{ marginTop: 4, fontSize: 14, color: SK.ink, fontWeight: 600 }}>{value}</div>}
      {chips && (
        <div style={{ marginTop: 4, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {chips.map((c: string, i: number) => (
            <span key={i} style={{ fontSize: 11.5, fontWeight: 600, padding: "5px 10px", borderRadius: 6, background: active.includes(i) ? SK.accent : SK.panelAlt, color: active.includes(i) ? "#0e1a26" : SK.ink2, border: `1px solid ${active.includes(i) ? SK.accent : SK.line}` }}>{c}</span>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

function DateBox({ d, m }: any) {
  return (
    <div style={{ width: 48, height: 48, borderRadius: 8, border: `1px solid ${SK.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: SK.panel }}>
      <div className="archivo" style={{ fontSize: 18, fontWeight: 900, color: SK.ink, lineHeight: 1 }}>{d}</div>
      <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em", marginTop: 2 }}>{m}</div>
    </div>
  );
}

function FullCandidateCard({ c, top }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${top ? SK.accent : SK.line}`, borderRadius: 12, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8, position: "relative", boxShadow: top ? `0 4px 16px -8px ${SK.accent}66` : "none" }}>
      {/* 上排：头像 + 姓名/标签/平台 + 匹配环 */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar name={c.name} color={c.color} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            {top && (
              <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: ".1em", padding: "2px 7px", background: SK.accent, color: "#0e1a26", borderRadius: 4 }}>AI · TOP MATCH</span>
            )}
            <span style={{ fontSize: 14, fontWeight: 800, color: SK.ink }}>{c.name}</span>
            <Tag tone="ink">{c.tag}</Tag>
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 5, flexWrap: "wrap" }}>
            {c.platforms.map((p: string, i: number) => (
              <span key={i} className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em", padding: "2px 5px", borderRadius: 3, background: SK.panelAlt, color: SK.ink3, border: `1px solid ${SK.line}` }}>{p}</span>
            ))}
          </div>
        </div>
        <MatchScore value={c.score} size={46} />
      </div>

      {/* 理由 */}
      <div style={{ fontSize: 12, color: SK.ink2, lineHeight: 1.5 }}>{c.reason}</div>

      {/* 下排：估价 + 操作 */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 8, borderTop: `1px solid ${SK.line2}` }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".14em" }}>AI 估价</span>
          <span className="archivo" style={{ fontSize: 18, fontWeight: 900, color: SK.ink, letterSpacing: "-.01em" }}>{c.price}</span>
        </div>
        <span style={{ flex: 1 }} />
        <button style={{ background: SK.ink, color: "#fff", border: "none", padding: "7px 14px", borderRadius: 7, fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap" }}>加入候选</button>
        <button style={{ background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}`, padding: "6px 14px", borderRadius: 7, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>查看</button>
      </div>
    </div>
  );
}

function BundleCard({ title, detail, roi, cost, hot }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${hot ? SK.accent : SK.line}`, borderRadius: 10, padding: "10px 12px", position: "relative" }}>
      {hot && <span style={{ position: "absolute", top: 8, right: 8, width: 7, height: 7, background: SK.pop }} />}
      <div style={{ fontSize: 12.5, fontWeight: 800, color: SK.ink }}>{title}</div>
      <div style={{ fontSize: 11, color: SK.ink3, marginTop: 3, lineHeight: 1.4 }}>{detail}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, alignItems: "baseline" }}>
        <div>
          <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".12em" }}>ROI</div>
          <div className="archivo" style={{ fontSize: 18, fontWeight: 900, color: hot ? SK.accent : SK.ink, letterSpacing: "-.02em" }}>{roi}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".12em" }}>BUDGET</div>
          <div className="mono" style={{ fontSize: 13, fontWeight: 700, color: SK.ink }}>{cost}</div>
        </div>
      </div>
    </div>
  );
}
