import { SK, I, Sidebar, Topbar, BrandMark, Tag, Panel } from "@/components/sk";

export function BrandRecap() {
  const platformPerf = [
    { p: "小红书 · 图文 ×3", views: "8.4M", eng: "12.4%", conv: "4.8%", roi: "5.6×", best: true },
    { p: "小红书 · 视频 ×2", views: "6.2M", eng: "9.1%", conv: "3.6%", roi: "4.4×" },
    { p: "抖音 · 短视频 ×3", views: "14.6M", eng: "7.8%", conv: "2.4%", roi: "3.2×" },
    { p: "视频号 · 短视频 ×2", views: "3.1M", eng: "10.6%", conv: "5.2%", roi: "4.8×" },
    { p: "直播 ×1", views: "1.8M", eng: "—", conv: "8.4%", roi: "6.2×", best: true },
  ];
  const insights = [
    { tone: "ok", text: "比预测 ROI 高 14%（4.8× vs 预测 4.2×）。最大贡献来自 张嘉豪 · 小红书图文「-15° 通勤」一文，单篇 ROI 6.8×。" },
    { tone: "accent", text: "受众重叠分析：你的客群与 张嘉豪 重叠 38%，与 贾俄仁加 重叠 12%。下一波建议向 贾俄仁加 倾斜以拓展新客群。" },
    { tone: "warn", text: "抖音内容 conversion 偏低（2.4%）。AI 分析：短视频前 3 秒未挂链接，建议下一期前置 5s 商品挂链。" },
    { tone: "ok", text: "AI 自动议价为本次合作整体节省 ¥124,000（实际成交 ¥820k vs 初次报价 ¥944k）。" },
  ];
  const NAV = [
    { key: "dash", label: "工作台", icon: I.dashboard },
    { key: "brief", label: "发布需求", icon: I.brief, badge: "AI" },
    { key: "find", label: "达人库", icon: I.search },
    { key: "deals", label: "协作中", icon: I.deals, badge: 5 },
    { key: "data", label: "数据复盘", icon: I.chart },
    { key: "wallet", label: "资金账户", icon: I.wallet },
    { key: "setting", label: "设置", icon: I.settings },
  ];
  const ACCOUNT = { name: "Lululemon CN", handle: "BRAND-LL-001", initials: "LL", color: "#a30f1a" };

  return (
    <div style={{ width: 1440, height: 900, display: "flex", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden" }}>
      <Sidebar items={NAV} active="data" role="brand" account={ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["数据复盘", "LL-2026-W03", "冬训上身"]} status={{ text: "已结案 · AI 自动生成", bg: "#0c6b39", fg: "#fff" }}
          action={<button style={{ background: "transparent", color: SK.ink, border: `1px solid ${SK.line}`, padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>导出 PDF</button>} />

        <div style={{ flex: 1, padding: "20px 26px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
          <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 18 }}>
            <BrandMark name="LL" color="#a30f1a" size={48} />
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".22em", fontWeight: 600 }}>RECAP · LL-2026-W03 · 11/02 → 02/28 · 4 位达人 · 11 项物料</div>
              <h1 className="archivo" style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 900, letterSpacing: "-.01em" }}>「LIVE THE NOW · 冬训上身」复盘报告</h1>
            </div>
            <div style={{ display: "flex", gap: 22 }}>
              <RecapKPI v="¥820k" k="实际投放" />
              <RecapKPI v="34.1M" k="总曝光" sub="+12% vs 预测" tone="ok" />
              <RecapKPI v="4.8×" k="综合 ROI" sub="+14% vs 预测" tone="accent" big />
              <RecapKPI v="92" k="AI 综合分" sub="行业 Top 5%" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: 12, flex: 1, minHeight: 0 }}>
            <Panel title="转化漏斗 · 实际 vs 预测" mono="FUNNEL"><Funnel /></Panel>

            <Panel title="平台表现 · 5 个渠道" mono="CHANNELS">
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.6fr .8fr .8fr .6fr", gap: 6, fontSize: 9.5, color: SK.ink3, letterSpacing: ".14em", fontWeight: 600, paddingBottom: 4, borderBottom: `1px solid ${SK.line}` }} className="mono">
                  <span>渠道</span><span>曝光</span><span>互动</span><span>ROI</span>
                </div>
                {platformPerf.map((p: any, i: number) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "1.6fr .8fr .8fr .6fr", gap: 6, padding: "6px 0", borderBottom: i < platformPerf.length - 1 ? `1px dashed ${SK.line}` : "none", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      {p.best && <span style={{ width: 5, height: 5, background: SK.pop }} />}
                      <span style={{ fontSize: 11.5, color: SK.ink, fontWeight: p.best ? 700 : 500 }}>{p.p}</span>
                    </div>
                    <span className="mono" style={{ fontSize: 11.5, color: SK.ink, fontWeight: 600 }}>{p.views}</span>
                    <span className="mono" style={{ fontSize: 11.5, color: SK.ink2 }}>{p.eng}</span>
                    <span className="archivo-black" style={{ fontSize: 13, color: p.best ? SK.accent : SK.ink, letterSpacing: "-.02em" }}>{p.roi}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Top 内容 · 单条贡献" mono="TOP CREATIVE">
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <TopContent rank="01" who="张嘉豪" platform="小红书图文" title="-15° 通勤 · 不抖不缩" v="2.8M" roi="6.8×" hot />
                <TopContent rank="02" who="贾俄仁加" platform="视频号短视频" title="越野跑遇到雪线那天" v="1.6M" roi="6.2×" />
                <TopContent rank="03" who="张嘉豪" platform="抖音短视频" title="阿勒泰的雪有多深" v="6.1M" roi="4.6×" />
                <TopContent rank="04" who="孙佳俊" platform="直播" title="冬训上身 · 直播带货" v="1.8M" roi="6.2×" />
                <TopContent rank="05" who="贾俄仁加" platform="小红书图文" title="一双跑鞋穿过的 12 个雪季" v="0.9M" roi="4.0×" />
              </div>
            </Panel>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12, height: 220 }}>
            <Panel title="AI 自动洞察 · 4 条" mono="INSIGHTS">
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {insights.map((it: any, i: number) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ flex: "0 0 auto", width: 22, height: 22, borderRadius: 5, background: it.tone === "ok" ? SK.ok + "26" : it.tone === "warn" ? SK.warn + "26" : SK.accent + "26", color: it.tone === "ok" ? SK.ok : it.tone === "warn" ? SK.warn : SK.accent, display: "grid", placeItems: "center" }}>
                      {it.tone === "warn" ? I.bolt : it.tone === "ok" ? I.check : I.spark}
                    </div>
                    <span style={{ fontSize: 12, color: SK.ink, lineHeight: 1.55 }}>{it.text}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="AI 经纪人 · 下一步建议" mono="NEXT STEP" right={<Tag tone="accent" solid>AI 已起草</Tag>}>
              <div style={{ fontSize: 12.5, color: SK.ink2, lineHeight: 1.65, marginBottom: 10 }}>基于本期复盘，AI 已为你拟定下一季 brief 草稿：</div>
              <div style={{ background: "#eef0fb", border: `1px solid #C1C2F3`, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: SK.accent }}>{I.spark}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 800, color: SK.ink }}>春训 2026 · 轻越野</span>
                </div>
                <ul style={{ margin: 0, padding: "0 0 0 18px", fontSize: 11.5, color: SK.ink2, lineHeight: 1.6 }}>
                  <li>主推 贾俄仁加 + 1 位新晋达人，拓客群</li>
                  <li>预算 ¥520k · 预估 ROI 4.6–5.2×</li>
                  <li>小红书 + 视频号 加重投放（本期 Top 渠道）</li>
                </ul>
                <button style={{ marginTop: 10, background: SK.ink, color: "#fff", border: "none", padding: "7px 12px", borderRadius: 7, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{I.spark}<span>采纳草稿 · 一键发布</span> {I.arrow}</button>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecapKPI({ v, k, sub, tone, big }: any) {
  const c = tone === "ok" ? SK.ok : tone === "accent" ? SK.accent : SK.ink;
  return (
    <div>
      <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>{k.toUpperCase()}</div>
      <div className="archivo-black" style={{ fontSize: big ? 26 : 20, color: c, marginTop: 3, letterSpacing: "-.02em", lineHeight: 1 }}>{v}</div>
      {sub && <div style={{ fontSize: 10.5, color: tone === "ok" || tone === "accent" ? c : SK.ink3, marginTop: 3, fontWeight: 600 }}>{sub}</div>}
    </div>
  );
}

function Funnel() {
  const stages = [
    { k: "投放预算", actual: "¥820k", predicted: "¥820k", pct: 100 },
    { k: "曝光", actual: "34.1M", predicted: "30M", pct: 90, lift: "+14%" },
    { k: "互动", actual: "3.2M", predicted: "2.7M", pct: 72, lift: "+18%" },
    { k: "点击", actual: "412k", predicted: "360k", pct: 52, lift: "+14%" },
    { k: "转化", actual: "28.4k", predicted: "22k", pct: 22, lift: "+29%" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {stages.map((s: any, i: number) => (
        <div key={i} style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3, fontSize: 11 }}>
            <span style={{ color: SK.ink, fontWeight: 700 }}>{s.k}</span>
            <span style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
              <span className="mono" style={{ color: SK.ink3, fontSize: 10 }}>预 {s.predicted}</span>
              <span className="mono" style={{ color: SK.ink, fontWeight: 700 }}>实 {s.actual}</span>
              {s.lift && <span className="mono" style={{ color: SK.ok, fontWeight: 700, fontSize: 10.5 }}>{s.lift}</span>}
            </span>
          </div>
          <div style={{ height: 22, background: "#e4e6f0", borderRadius: 4, overflow: "hidden", position: "relative", clipPath: `polygon(0 0, ${s.pct}% 0, ${s.pct - 4}% 100%, 0 100%)` }}>
            <div style={{ width: "100%", height: "100%", background: i === 0 ? SK.ink : i < 4 ? "#1c2e3f" : SK.accent }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function TopContent({ rank, who, platform, title, v, roi, hot }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: `1px dashed ${SK.line}` }}>
      <span className="archivo-black" style={{ fontSize: 16, color: hot ? SK.accent : SK.ink3, width: 22, letterSpacing: "-.02em" }}>{rank}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: SK.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".08em", marginTop: 1 }}>{who} · {platform}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div className="mono" style={{ fontSize: 11, color: SK.ink2 }}>{v}</div>
        <div className="archivo-black" style={{ fontSize: 12.5, color: hot ? SK.accent : SK.ink, letterSpacing: "-.02em" }}>{roi}</div>
      </div>
    </div>
  );
}
