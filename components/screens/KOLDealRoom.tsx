import { Fragment } from "react";
import { SK, I, Sidebar, Topbar, BrandMark, Tag, StatusDot, SectionHead } from "@/components/sk";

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

export function KOLDealRoom() {
  const stages = [
    { k: "Brief", s: "done" }, { k: "脚本", s: "done" }, { k: "拍摄", s: "done" }, { k: "提交", s: "done" },
    { k: "审核", s: "current" }, { k: "上线", s: "pending" }, { k: "结算", s: "pending" },
  ];
  const tasks = [
    { kind: "短视频 #01", title: "雪山长卷 · 30s 竖版", platform: "小红书", status: "已通过", tone: "ok", when: "11/22 通过审核" },
    { kind: "短视频 #02", title: "雪友圈 · 45s 横屏", platform: "抖音", status: "审核中", tone: "warn", when: "11/24 提交 · AI 检查通过" },
    { kind: "图文 #01", title: "野雪装备穿搭 9 图", platform: "小红书", status: "已通过", tone: "ok", when: "11/20 通过审核" },
    { kind: "直播", title: "冬训上身 · 直播带货", platform: "视频号", status: "12/15 待开播", tone: "ink", when: "12/15 20:00–22:00" },
  ];
  const chat = [
    { from: "brand", name: "Lululemon · 品牌方", text: "短视频 #02 想加一句「适合零下 15°C 通勤」的卖点，本周能改吗？" },
    { from: "ai", text: "已收到品牌反馈。已为你提取 3 个备选话术 ⬇\n· 「-15℃ 通勤 · 不抖不缩」\n· 「南方人北上的第一件外套」\n· 「我去阿勒泰穿的就是它」\n你倾向哪个？", suggestion: true },
    { from: "kol", name: "张嘉豪", text: "用第三个，更自然。我傍晚补一条 8 秒口播，明早上传。" },
    { from: "ai", text: "已安排：1. 同步给品牌方 · 2. 起草补充 SOW（不加价） · 3. 设置 11/26 09:00 自动复审。\n品牌方回复：「OK，期待」 ✓", action: true },
  ];

  return (
    <div style={{ width: 1440, height: 900, display: "flex", background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden" }}>
      <Sidebar items={KOL_NAV} active="deals" role="talent" account={KOL_ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["履约中心", "LL-2026-W03", "冬训上身"]} status={{ text: "履约中 · 65%", bg: SK.accent, fg: "#0e1a26" }} />

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <div style={{ flex: 1, padding: "20px 24px 16px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
            <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
              <BrandMark name="LL" color="#a30f1a" size={48} />
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>DEAL · LL-2026-W03 · 张嘉豪 × LULULEMON</div>
                <h1 className="archivo" style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 900, letterSpacing: "-.01em" }}>「LIVE THE NOW · 冬训上身」联投</h1>
                <div style={{ fontSize: 12, color: SK.ink2, marginTop: 4 }}>签约日 11/02 · 上线截止 12/15 · 内容物料 4 项 · 平台 小红书 / 抖音 / 视频号</div>
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                <Mini k="合作金额" v="¥240,000" />
                <Mini k="已结算" v="¥60,000" sub="Brief 阶段" tone="ok" />
                <Mini k="待结算" v="¥180,000" sub="T+3 · 上线后" tone="accent" />
              </div>
            </div>

            <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 20px" }}>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 12 }}>
                <SectionHead title="履约时间线" subtitle="AI 经纪人代你跟进每一个节点 · 全链路资金托管" />
                <span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".14em" }}>T-21 DAYS</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                {stages.map((s, i) => (
                  <Fragment key={i}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 14, background: s.s === "done" ? SK.ink : s.s === "current" ? SK.accent : "#e4e6f0", color: s.s === "pending" ? SK.ink3 : "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800, border: s.s === "current" ? `3px solid ${SK.accent}44` : "none", position: "relative" }}>
                        {s.s === "done" ? I.check : i + 1}
                        {s.s === "current" && <span style={{ position: "absolute", top: -4, right: -4, width: 7, height: 7, background: SK.pop }} />}
                      </div>
                      <span style={{ fontSize: 11.5, fontWeight: s.s === "current" ? 800 : 600, color: s.s === "pending" ? SK.ink3 : SK.ink }}>{s.k}</span>
                    </div>
                    {i < stages.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: stages[i + 1].s === "pending" ? "#dde0ee" : SK.ink, margin: "0 6px", marginTop: -16 }} />
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 14, flex: 1, minHeight: 0 }}>
              <section style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 16px", display: "flex", flexDirection: "column" }}>
                <SectionHead title="内容物料 · 4 项" right={<span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".14em" }}>已交付 2 / 4</span>} />
                <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
                  {tasks.map((t, i) => (
                    <div key={i} style={{ border: `1px solid ${t.tone === "warn" ? "#B56DB8" : SK.line}`, background: t.tone === "warn" ? "#f6eef7" : SK.panelAlt, borderRadius: 10, padding: "10px 12px", display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: SK.ink, color: "#fff", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700, letterSpacing: ".06em" }}>{t.kind.split(" ")[0]}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: SK.ink }}>{t.title}</div>
                        <div style={{ fontSize: 11, color: SK.ink3, marginTop: 3 }}>{t.platform} · {t.when}</div>
                      </div>
                      <Tag tone={t.tone === "ok" ? "ok" : t.tone === "warn" ? "warn" : "ink"} solid>{t.status}</Tag>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "auto", padding: "10px 12px", background: SK.panelAlt, border: `1px dashed ${SK.line}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: SK.accent }}>{I.spark}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: SK.ink }}>AI 已为本期内容提取 6 个高潜话题</div>
                    <div style={{ fontSize: 11, color: SK.ink3, marginTop: 2 }}>「南方人冬训」「-15° 通勤」「阿勒泰」…</div>
                  </div>
                  <button style={{ fontSize: 11.5, fontWeight: 700, color: SK.ink, background: "#fff", border: `1px solid ${SK.line}`, padding: "6px 10px", borderRadius: 7 }}>采纳</button>
                </div>
              </section>

              <section style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 14, padding: "14px 16px", display: "flex", flexDirection: "column", minHeight: 0 }}>
                <SectionHead title="协作沟通 · AI 经纪人居中" subtitle="所有对外沟通自动留痕、自动转译、自动入合同" right={<Tag tone="ok">资金托管中</Tag>} />
                <div style={{ marginTop: 10, flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 10 }}>
                  {chat.map((m, i) => <ChatBubble key={i} m={m} />)}
                </div>
                <div style={{ marginTop: 10, background: SK.panelAlt, border: `1px solid ${SK.line}`, borderRadius: 12, padding: "8px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, color: SK.ink3, letterSpacing: ".14em", padding: "2px 6px", background: "#fff", borderRadius: 4 }}>对 品牌方</span>
                  <input style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: 13, color: SK.ink, fontFamily: "inherit" }} placeholder="说话或交给 AI 经纪人代你回复…" defaultValue="" />
                  <button style={{ fontSize: 11, fontWeight: 600, color: SK.ink, background: "#fff", border: `1px solid ${SK.line}`, padding: "5px 10px", borderRadius: 6 }}>AI 代答</button>
                  <button style={{ background: SK.ink, color: "#fff", border: "none", width: 28, height: 28, borderRadius: 6, display: "grid", placeItems: "center" }}>{I.send}</button>
                </div>
              </section>
            </div>
          </div>

          <aside style={{ width: 320, flex: "0 0 320px", borderLeft: `1px solid ${SK.line}`, background: SK.panelAlt, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
            <div>
              <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".2em", color: SK.ink3, fontWeight: 600 }}>SETTLEMENT · 资金托管</div>
              <div style={{ marginTop: 8, background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 12, padding: "14px 16px" }}>
                <div className="archivo" style={{ fontSize: 30, fontWeight: 900, color: SK.ink, letterSpacing: "-.02em" }}>¥240,000</div>
                <div style={{ fontSize: 11, color: SK.ink3, marginTop: 2 }}>合作总金额 · 已全额托管</div>
                <div style={{ height: 8, background: SK.line2, borderRadius: 4, marginTop: 12, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, width: "25%", background: SK.ok }} />
                  <div style={{ position: "absolute", inset: 0, left: "25%", width: "30%", background: SK.accent }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11 }}>
                  <span><StatusDot tone="ok" /> 已结算 ¥60k</span>
                  <span style={{ color: SK.accent }}><StatusDot /> 履约中 ¥72k</span>
                  <span style={{ color: SK.ink3 }}>· 待 ¥108k</span>
                </div>
              </div>
            </div>

            <div>
              <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".2em", color: SK.ink3, fontWeight: 600 }}>NEXT PAYOUTS</div>
              <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 6 }}>
                <PayoutRow label="短视频 #02 验收" amt="¥48,000" eta="T+3 · 11/28" tone="accent" />
                <PayoutRow label="直播 验收" amt="¥84,000" eta="T+3 · 12/18" />
                <PayoutRow label="复盘报告" amt="¥48,000" eta="T+3 · 12/22" />
              </div>
            </div>

            <div>
              <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".2em", color: SK.ink3, fontWeight: 600 }}>AI · 本单战绩</div>
              <div style={{ marginTop: 6, background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: SK.accent }}>{I.spark}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: SK.ink }}>AI 帮你赢回 ¥38,000</span>
                </div>
                <div style={{ fontSize: 11, color: SK.ink2, marginTop: 6, lineHeight: 1.55 }}>
                  · 初次报价 ¥180k → 终签 ¥240k<br />· 单条复用权 +¥18k<br />· 跨平台扩量 +¥20k
                </div>
              </div>
            </div>

            <div style={{ marginTop: "auto" }}>
              <button style={{ width: "100%", background: SK.ink, color: "#fff", border: "none", padding: "12px", borderRadius: 10, fontSize: 13, fontWeight: 800, letterSpacing: ".02em", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                {I.shield}<span>查看合同 · 资金流水</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Mini({ k, v, sub, tone }: any) {
  const c = tone === "ok" ? SK.ok : tone === "accent" ? SK.accent : SK.ink;
  return (
    <div>
      <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>{k.toUpperCase()}</div>
      <div className="archivo" style={{ fontSize: 18, fontWeight: 900, color: c, marginTop: 3, letterSpacing: "-.02em" }}>{v}</div>
      {sub && <div style={{ fontSize: 10.5, color: SK.ink3, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function ChatBubble({ m }: any) {
  if (m.from === "ai") {
    return (
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{ width: 26, height: 26, borderRadius: 7, background: `linear-gradient(135deg, ${SK.accent}, ${SK.pop})`, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 10, fontFamily: "Archivo Black", flex: "0 0 auto" }}>SK</div>
        <div style={{ flex: 1, background: "#eef0fb", border: `1px solid #C1C2F3`, borderRadius: 10, padding: "9px 12px" }}>
          <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".14em", marginBottom: 4, fontWeight: 600 }}>AI 经纪人</div>
          <div style={{ fontSize: 12.5, color: SK.ink, lineHeight: 1.6, whiteSpace: "pre-line" }}>{m.text}</div>
          {m.suggestion && (
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <button style={{ fontSize: 11, fontWeight: 700, padding: "4px 9px", borderRadius: 5, background: SK.ink, color: "#fff", border: "none" }}>用 ③</button>
              <button style={{ fontSize: 11, fontWeight: 600, padding: "4px 9px", borderRadius: 5, background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}` }}>再生成</button>
            </div>
          )}
          {m.action && (
            <div style={{ display: "flex", gap: 6, marginTop: 8, alignItems: "center" }}>
              <span style={{ color: SK.ok }}>{I.check}</span>
              <span className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".1em" }}>AUTO-EXECUTED · 3 ACTIONS</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  const isMe = m.from === "kol";
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: isMe ? "row-reverse" : "row" }}>
      <div style={{ width: 26, height: 26, borderRadius: 7, background: isMe ? "#0e1a26" : "#a30f1a", display: "grid", placeItems: "center", color: "#fff", fontWeight: 800, fontSize: 10, fontFamily: "Archivo Black", flex: "0 0 auto" }}>{isMe ? "张" : "LL"}</div>
      <div style={{ maxWidth: "70%", background: isMe ? "#0e1a26" : SK.panelAlt, color: isMe ? "#fff" : SK.ink, border: isMe ? "none" : `1px solid ${SK.line}`, borderRadius: 10, padding: "9px 12px" }}>
        <div className="mono" style={{ fontSize: 9.5, color: isMe ? "rgba(255,255,255,.5)" : SK.ink3, letterSpacing: ".14em", marginBottom: 4, fontWeight: 600 }}>{m.name}</div>
        <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>{m.text}</div>
      </div>
    </div>
  );
}

function PayoutRow({ label, amt, eta, tone }: any) {
  const c = tone === "accent" ? SK.accent : SK.ink;
  return (
    <div style={{ background: SK.panel, border: `1px solid ${SK.line}`, borderRadius: 8, padding: "8px 11px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: SK.ink }}>{label}</div>
        <div className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".06em", marginTop: 2 }}>{eta}</div>
      </div>
      <div className="archivo" style={{ fontSize: 14, fontWeight: 800, color: c, letterSpacing: "-.01em" }}>{amt}</div>
    </div>
  );
}
