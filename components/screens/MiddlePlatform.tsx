import { SK, Chip, SKMark } from "@/components/sk";

export function MiddlePlatform() {
  const capabilities = [
    { k: "撮合", en: "MATCHING", icon: "①", m1: "1,284 / 日", m1k: "撮合事件", m2: "94.2%", m2k: "匹配召回", model: "STARMATCH-v3.2", color: SK.accent, live: 23 },
    { k: "提案", en: "PROPOSAL", icon: "②", m1: "412 / 日", m1k: "提案生成", m2: "82s", m2k: "平均生成", model: "PROPGEN-v2.6", color: SK.blue, live: 8 },
    { k: "沟通", en: "DIALOG", icon: "③", m1: "8,648 / 日", m1k: "对话消息", m2: "0.94", m2k: "信任分中位", model: "DIALOG-v4.1", color: "#7a5af8", live: 142 },
    { k: "履约", en: "FULFILL", icon: "④", m1: "184 / 在飞", m1k: "活跃合作", m2: "96.4%", m2k: "准时率", model: "FULFILL-v2.0", color: SK.ok, live: 184 },
    { k: "复盘", en: "RECAP", icon: "⑤", m1: "62 / 周", m1k: "复盘报告", m2: "+12.4%", m2k: "次周复购", model: "RECAP-v3.0", color: "#d97706", live: 4 },
  ];
  const events = [
    { t: "13:42:08", lvl: "MATCH", text: "Lululemon × 张嘉豪 · 匹配 96 · 已推送", tone: "accent" },
    { t: "13:42:01", lvl: "PRICE", text: "AI 议价完成 · ¥150k → ¥182k · Arc'teryx 单", tone: "ok" },
    { t: "13:41:46", lvl: "CONTRACT", text: "合同 LL-2026-W04 · 已自动签发 · 资金托管 ¥820k", tone: "ok" },
    { t: "13:41:32", lvl: "DIALOG", text: "AI 代回品牌方 8 条消息 · 平均 0.6 秒", tone: "accent" },
    { t: "13:41:11", lvl: "RECAP", text: "「冬训上身」复盘报告 · 已生成", tone: "ok" },
    { t: "13:40:58", lvl: "MATCH", text: "可隆 韩国 × 张丁月 · 出海撮合 · 双语提案中", tone: "accent" },
    { t: "13:40:42", lvl: "RISK", text: "范可新 与竞品 Arc'teryx 接洽（公开线索）", tone: "warn" },
    { t: "13:40:18", lvl: "PAYOUT", text: "T+3 自动结算 · ¥48,000 · 张嘉豪", tone: "ok" },
    { t: "13:40:02", lvl: "ONBOARD", text: "新晋达人 @陈雪 · AI 体检完成 92 分", tone: "accent" },
    { t: "13:39:51", lvl: "MATCH", text: "Burton × 4 位野雪达人 · 组合方案已生成", tone: "accent" },
  ];
  const dataAssets = [
    { k: "用户行为日志", v: "8.4B", unit: "条", desc: "达人 + 品牌 全链路行为", icon: "▦", since: "2022" },
    { k: "内容指纹库", v: "412M", unit: "条", desc: "图文/视频 多模态向量", icon: "◆", since: "2023" },
    { k: "价格历史库", v: "6.2M", unit: "笔", desc: "全平台合作价格 · 自动估值", icon: "¥", since: "2022" },
    { k: "合同条款库", v: "1.8M", unit: "份", desc: "模板 + 实例 · 自动生成", icon: "§", since: "2022" },
    { k: "复盘报告库", v: "82k", unit: "份", desc: "ROI / 漏斗 / 受众 / 归因", icon: "✓", since: "2023" },
    { k: "受众画像库", v: "240M", unit: "人", desc: "细分到品类 × 平台 × 城市", icon: "◉", since: "2023" },
  ];

  return (
    <div style={{ width: 1440, height: 900, background: "#eaecf3", color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <header style={{ height: 56, background: "#0e1a26", color: "#fff", display: "flex", alignItems: "center", padding: "0 24px", gap: 18, borderBottom: `1px solid #1a2940` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SKMark size={26} dark />
          <span style={{ fontSize: 14, fontWeight: 900, letterSpacing: ".04em" }}>星纪鲤 · AI 商业化中台</span>
          <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.45)", letterSpacing: ".22em", marginLeft: 4 }}>INFRASTRUCTURE · v.26.3.0</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12 }}>
          <span style={{ width: 8, height: 8, borderRadius: 4, background: SK.ok, boxShadow: `0 0 8px ${SK.ok}` }} />
          <span style={{ color: "rgba(255,255,255,.85)" }}>5 / 5 模型在线</span>
          <span style={{ color: "rgba(255,255,255,.3)" }}>·</span>
          <span style={{ color: "rgba(255,255,255,.85)" }}>P95 延迟 142ms</span>
          <span style={{ color: "rgba(255,255,255,.3)" }}>·</span>
          <span className="mono" style={{ color: "rgba(255,255,255,.55)", letterSpacing: ".16em" }}>UPTIME 99.97%</span>
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ background: SK.accent, color: SK.ink, border: "none", padding: "7px 14px", borderRadius: 7, fontSize: 12, fontWeight: 700 }}>导出周报</button>
      </header>

      <div style={{ padding: "18px 24px 10px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 600 }}>STAR KOI · MIDDLE PLATFORM · 实时</div>
          <h1 className="archivo" style={{ margin: "6px 0 0", fontSize: 26, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1.05 }}>
            五个 AI 能力 · 一个数据闭环 ·<span style={{ color: SK.accent }}> 数据沉淀为平台资产</span>
          </h1>
          <div style={{ fontSize: 12, color: SK.ink2, marginTop: 4 }}>撮合 / 提案 / 沟通 / 履约 / 复盘——每一次合作都让平台变得更聪明</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <BigStat v="3,124" k="签约达人" sub="+24 本周" />
          <BigStat v="287" k="活跃品牌" sub="+12 本周" tone="accent" />
          <BigStat v="¥48.6M" k="本周流水" sub="+18% MoM" tone="ok" />
          <BigStat v="11,184" k="今日事件" sub="实时刷新" />
        </div>
      </div>

      <div style={{ padding: "0 24px 14px", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {capabilities.map((c, i) => <CapCard key={i} c={c} />)}
      </div>

      <div style={{ flex: 1, padding: "0 24px 18px", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 14, minHeight: 0 }}>
        <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 18px 8px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
            <div>
              <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 700 }}>SYSTEM FLOW · 数据闭环</div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: SK.ink, marginTop: 2 }}>每一次合作都流过完整闭环 · 沉淀到平台资产</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <Chip active>实时</Chip><Chip>本日</Chip><Chip>本周</Chip>
            </div>
          </div>
          <DataFlowDiagram />
          <div style={{ display: "flex", gap: 14, marginTop: 6, justifyContent: "center" }}>
            <Legend dot={SK.accent} k="撮合事件" />
            <Legend dot={SK.blue} k="提案 + 沟通" />
            <Legend dot={SK.ok} k="履约 + 结算" />
            <Legend dot="#d97706" k="复盘回流" />
          </div>
        </div>

        <div style={{ background: "#0e1a26", color: "#fff", borderRadius: 14, padding: "14px 18px", display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div>
              <div className="mono" style={{ fontSize: 9.5, color: "rgba(255,255,255,.55)", letterSpacing: ".22em", fontWeight: 700 }}>LIVE STREAM · 实时事件</div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: "#fff", marginTop: 2 }}>AI 经纪人 · 全平台活动</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: 4, background: SK.ok, boxShadow: `0 0 8px ${SK.ok}` }} />
              <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.6)", letterSpacing: ".18em" }}>LIVE</span>
            </div>
          </div>
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 2 }}>
            {events.map((e, i) => {
              const c = e.tone === "ok" ? SK.ok : e.tone === "warn" ? "#f0a000" : SK.accent;
              return (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "78px 70px 1fr", gap: 10, padding: "6px 6px", borderBottom: "1px solid rgba(255,255,255,.05)", fontFamily: "JetBrains Mono, monospace", fontSize: 10.5, alignItems: "center" }}>
                  <span style={{ color: "rgba(255,255,255,.4)", letterSpacing: ".04em" }}>{e.t}</span>
                  <span style={{ padding: "2px 6px", borderRadius: 3, background: c + "26", color: c, fontWeight: 700, letterSpacing: ".08em", textAlign: "center", fontSize: 9.5 }}>{e.lvl}</span>
                  <span style={{ color: "rgba(255,255,255,.85)", fontFamily: '"Noto Sans SC", system-ui, sans-serif', fontSize: 11.5 }}>{e.text}</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.4)", letterSpacing: ".14em" }}>今日 · 11,184 个事件</span>
            <button style={{ fontSize: 11, fontWeight: 600, color: "#fff", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", padding: "5px 10px", borderRadius: 5 }}>看全部 →</button>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 24px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
          <div>
            <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".22em", fontWeight: 700 }}>DATA ASSETS · 沉淀到平台</div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: SK.ink, marginTop: 2 }}>每一次撮合 · 提案 · 沟通 · 履约 · 复盘 都在让数据资产增厚</div>
          </div>
          <span className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".14em" }}>UPDATED · 13:42</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
          {dataAssets.map((d, i) => (
            <div key={i} style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 10, padding: "10px 12px", position: "relative", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="archivo-black" style={{ fontSize: 18, color: SK.accent, letterSpacing: "-.02em" }}>{d.icon}</span>
                <span className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em" }}>SINCE {d.since}</span>
              </div>
              <div style={{ marginTop: 4 }}>
                <span className="archivo-black" style={{ fontSize: 22, color: SK.ink, letterSpacing: "-.02em" }}>{d.v}</span>
                <span className="mono" style={{ fontSize: 11, color: SK.ink3, marginLeft: 4 }}>{d.unit}</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: SK.ink, marginTop: 3 }}>{d.k}</div>
              <div style={{ fontSize: 10.5, color: SK.ink3, marginTop: 2, lineHeight: 1.4 }}>{d.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CapCard({ c }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 12, padding: "12px 14px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: c.color }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="archivo-black" style={{ fontSize: 16, color: c.color, letterSpacing: "-.02em" }}>{c.icon}</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 900, color: SK.ink, lineHeight: 1 }}>{c.k}</div>
            <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", marginTop: 2 }}>{c.en}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: SK.ok, boxShadow: `0 0 6px ${SK.ok}` }} />
          <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: SK.ink }}>{c.live}</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
        <div>
          <div className="archivo-black" style={{ fontSize: 18, color: SK.ink, letterSpacing: "-.02em" }}>{c.m1.split(" ")[0]}</div>
          <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em" }}>{c.m1k.toUpperCase()} · {c.m1.split(" ")[1] || ""}</div>
        </div>
        <div style={{ width: 1, background: SK.line }} />
        <div>
          <div className="archivo-black" style={{ fontSize: 18, color: c.color, letterSpacing: "-.02em" }}>{c.m2}</div>
          <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em" }}>{c.m2k.toUpperCase()}</div>
        </div>
      </div>
      <div style={{ marginTop: 10, paddingTop: 8, borderTop: `1px dashed ${SK.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".08em" }}>{c.model}</span>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: ".06em", padding: "1px 5px", borderRadius: 3, background: SK.ok + "26", color: SK.ok }}>HEALTHY</span>
      </div>
    </div>
  );
}

function BigStat({ v, k, sub, tone }: any) {
  const c = tone === "ok" ? SK.ok : tone === "accent" ? SK.accent : SK.ink;
  return (
    <div>
      <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>{k.toUpperCase()}</div>
      <div className="archivo-black" style={{ fontSize: 22, color: c, letterSpacing: "-.02em", lineHeight: 1, marginTop: 3 }}>{v}</div>
      <div style={{ fontSize: 10.5, color: SK.ink3, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function Legend({ dot, k }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 8, height: 8, borderRadius: 4, background: dot }} />
      <span style={{ fontSize: 11, color: SK.ink2 }}>{k}</span>
    </div>
  );
}

function DataFlowDiagram() {
  return (
    <div style={{ flex: 1, position: "relative", minHeight: 320 }}>
      <svg width="100%" height="100%" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="koiHub" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={SK.accent} />
            <stop offset="100%" stopColor={SK.pop} />
          </linearGradient>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#0e1a2608" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="360" fill="url(#grid)" />
        <g>
          <rect x="20" y="30" width="160" height="148" rx="12" fill="#0e1a26" />
          <text x="35" y="55" fill="rgba(255,255,255,.5)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".18em", fontWeight: 700 }}>SUPPLY · 达人池</text>
          <text x="35" y="86" fill="#fff" style={{ fontSize: 30, fontFamily: "Archivo Black", letterSpacing: "-.02em" }}>3,124</text>
          <text x="35" y="106" fill="rgba(255,255,255,.6)" style={{ fontSize: 11 }}>签约运动达人</text>
          <text x="35" y="130" fill={SK.pop} style={{ fontSize: 11, fontFamily: "JetBrains Mono", letterSpacing: ".06em" }}>12 奥运冠军 · 168 头部</text>
          <text x="35" y="148" fill="rgba(255,255,255,.45)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".06em" }}>3 板块 · 8 平台</text>
          <text x="35" y="166" fill="rgba(255,255,255,.45)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".06em" }}>覆盖粉丝 6.8B</text>
          <g>
            {[0, 1, 2, 3, 4].map(i => (
              <circle key={i} cx={185} cy={70 + i * 22} r="3" fill={SK.accent}>
                <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        </g>
        <g>
          <rect x="620" y="30" width="160" height="148" rx="12" fill={SK.accent} />
          <text x="635" y="55" fill="rgba(14,26,38,.55)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".18em", fontWeight: 700 }}>DEMAND · 品牌方</text>
          <text x="635" y="86" fill="#0e1a26" style={{ fontSize: 30, fontFamily: "Archivo Black", letterSpacing: "-.02em" }}>287</text>
          <text x="635" y="106" fill="rgba(14,26,38,.7)" style={{ fontSize: 11 }}>活跃合作品牌</text>
          <text x="635" y="130" fill="#0e1a26" style={{ fontSize: 11, fontFamily: "JetBrains Mono", letterSpacing: ".06em", fontWeight: 700 }}>42 国际 · 86 头部</text>
          <text x="635" y="148" fill="rgba(14,26,38,.55)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".06em" }}>本季 brief 412 单</text>
          <text x="635" y="166" fill="rgba(14,26,38,.55)" style={{ fontSize: 10, fontFamily: "JetBrains Mono", letterSpacing: ".06em" }}>预算池 ¥4.2 亿</text>
          <g>
            {[0, 1, 2, 3, 4].map(i => (
              <circle key={i} cx={615} cy={70 + i * 22} r="3" fill="#0e1a26">
                <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        </g>
        <g stroke="#0e1a26" strokeWidth="1.5" fill="none" strokeDasharray="3 4">
          <path d="M195 104 C 260 104, 300 104, 350 104" />
          <path d="M605 104 C 540 104, 500 104, 450 104" />
        </g>
        <g>
          {[0, 1, 2].map(i => (
            <circle key={i} r="3.5" fill={SK.accent}>
              <animateMotion path="M195 104 C 260 104, 300 104, 380 104" dur="3s" begin={`${i * 1}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {[0, 1, 2].map(i => (
            <circle key={`b${i}`} r="3.5" fill="#0e1a26">
              <animateMotion path="M605 104 C 540 104, 500 104, 420 104" dur="3s" begin={`${i * 1 + 0.5}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
        <g>
          <circle cx="400" cy="104" r="74" fill="url(#koiHub)" opacity="0.15" />
          <circle cx="400" cy="104" r="58" fill="url(#koiHub)" opacity="0.3" />
          <circle cx="400" cy="104" r="42" fill="#0e1a26" />
          <text x="400" y="98" fill={SK.pop} textAnchor="middle" style={{ fontSize: 11, fontFamily: "JetBrains Mono", letterSpacing: ".24em", fontWeight: 700 }}>STAR KOI</text>
          <text x="400" y="115" fill="#fff" textAnchor="middle" style={{ fontSize: 14, fontFamily: "Archivo Black", letterSpacing: "-.01em" }}>AI 经纪人</text>
        </g>
        <line x1="400" y1="146" x2="400" y2="200" stroke="#0e1a26" strokeWidth="1.5" />
        {[
          { x: 80, k: "撮合", c: SK.accent },
          { x: 240, k: "提案", c: SK.blue },
          { x: 400, k: "沟通", c: "#7a5af8" },
          { x: 560, k: "履约", c: SK.ok },
          { x: 720, k: "复盘", c: "#d97706" },
        ].map((n, i) => (
          <g key={i}>
            <path d={`M400 200 Q 400 220 ${n.x} 240`} stroke="#0e1a26" strokeWidth="1" fill="none" strokeDasharray="2 3" opacity="0.4" />
            <rect x={n.x - 48} y="240" width="96" height="44" rx="8" fill="#fff" stroke={n.c} strokeWidth="1.5" />
            <text x={n.x} y="261" fill="#0e1a26" textAnchor="middle" style={{ fontSize: 13, fontWeight: 800 }}>{n.k}</text>
            <text x={n.x} y="276" fill={n.c} textAnchor="middle" style={{ fontSize: 9, fontFamily: "JetBrains Mono", letterSpacing: ".18em", fontWeight: 700 }}>{["MATCH", "PROP", "DIALOG", "FULFILL", "RECAP"][i]}</text>
            <path d={`M${n.x} 284 L ${n.x} 308`} stroke={n.c} strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={n.x} cy="308" r="3" fill={n.c}>
              <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        <g>
          <rect x="20" y="316" width="760" height="32" rx="8" fill="#0e1a26" />
          <text x="36" y="338" fill={SK.pop} style={{ fontSize: 11, fontFamily: "JetBrains Mono", letterSpacing: ".18em", fontWeight: 700 }}>DATA SEDIMENT ▸ 资产沉淀</text>
          <text x="220" y="338" fill="rgba(255,255,255,.85)" style={{ fontSize: 11 }}>用户行为 · 内容指纹 · 价格历史 · 合同条款 · 复盘归因 · 受众画像</text>
          <text x="660" y="338" fill={SK.accent} style={{ fontSize: 11, fontFamily: "JetBrains Mono", letterSpacing: ".06em", fontWeight: 700 }}>+18% 周环比</text>
        </g>
        <path d="M720 308 Q 770 308, 770 200 Q 770 100, 470 104" stroke="#d97706" strokeWidth="1.5" fill="none" strokeDasharray="4 5" opacity="0.7" />
        <text x="740" y="180" fill="#d97706" style={{ fontSize: 9.5, fontFamily: "JetBrains Mono", letterSpacing: ".14em", fontWeight: 700 }} transform="rotate(-90 740 180)">FEEDBACK · 复盘回流</text>
      </svg>
    </div>
  );
}
