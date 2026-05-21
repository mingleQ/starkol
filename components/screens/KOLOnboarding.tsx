import { Fragment } from "react";
import { SK, I, SKMark, Tag, Panel } from "@/components/sk";

export function KOLOnboarding() {
  const subscores = [
    { k: "内容力", v: 94, sub: "Top 3% · 单板野雪垂类", bar: 94 },
    { k: "互动率", v: 88, sub: "高于同档 +14%", bar: 88 },
    { k: "商业转化", v: 82, sub: "近 90 天 ROI 4.2×", bar: 82 },
    { k: "受众纯度", v: 96, sub: "运动消费力 ↑ · 极少 KOC 水分", bar: 96 },
  ];
  const audience: any[] = [
    { k: "男 / 女", v: "62 / 38", bar: [62, 38], colors: [SK.ink, SK.accent] },
    { k: "25–34 岁", v: "47%" },
    { k: "一二线城市", v: "71%" },
    { k: "运动 / 户外 兴趣", v: "84%" },
    { k: "悦己消费 · 高线", v: "Top 8%" },
  ];
  const platformBinds = [
    { p: "小红书", h: "@野雪张嘉豪", f: "12.8M", color: "#ff2741", ok: true },
    { p: "抖音", h: "@野雪张嘉豪", f: "8.4M", color: "#0e1a26", ok: true },
    { p: "视频号", h: "张嘉豪", f: "3.1M", color: "#1aad19", ok: true },
    { p: "B 站", h: "野雪张嘉豪", f: "2.6M", color: "#00a1d6", ok: true },
    { p: "Instagram", h: "@zhangjiahao", f: "1.5M", color: "#e1306c", ok: true },
    { p: "TikTok", h: "@zhangjiahao", f: "—", color: "#0e1a26", ok: false },
  ];

  return (
    <div style={{ width: 1440, height: 900, background: SK.bg, color: SK.ink, fontFamily: '"Noto Sans SC", system-ui, sans-serif', overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <header style={{ height: 64, borderBottom: `1px solid ${SK.line}`, background: SK.panel, display: "flex", alignItems: "center", padding: "0 32px", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <SKMark size={32} />
          <div style={{ lineHeight: 1.05 }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: SK.ink }}>星纪鲤</div>
            <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".22em", marginTop: 3, fontWeight: 700 }}>STAR KOI</div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 0, alignItems: "center" }}>
          {["身份认证", "平台绑定", "AI 体检", "AI 经纪人激活"].map((s, i) => (
            <Fragment key={i}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: i < 2 ? SK.ink : i === 2 ? SK.accent : "#e4e6f0", color: i < 3 ? "#fff" : SK.ink3, display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800, border: i === 2 ? `3px solid ${SK.accent}33` : "none" }}>
                  {i < 2 ? I.check : i + 1}
                </div>
                <span style={{ fontSize: 12.5, fontWeight: i === 2 ? 800 : 500, color: i <= 2 ? SK.ink : SK.ink3 }}>{s}</span>
              </div>
              {i < 3 && <div style={{ width: 60, height: 2, background: i < 1 ? SK.ink : "#dde0ee", margin: "0 14px" }} />}
            </Fragment>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span className="mono" style={{ fontSize: 10.5, color: SK.ink3, letterSpacing: ".18em" }}>步骤 03 / 04</span>
          <button style={{ background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}`, padding: "8px 14px", borderRadius: 8, fontSize: 12.5, fontWeight: 600 }}>保存草稿 · 稍后</button>
        </div>
      </header>

      <div style={{ background: "#0e1a26", padding: "22px 32px", color: "#fff", position: "relative", overflow: "hidden", borderBottom: `1px solid ${SK.line}` }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=2200&q=70&auto=format)", backgroundSize: "cover", backgroundPosition: "center 30%", opacity: 0.28, maskImage: "linear-gradient(90deg, transparent 0%, transparent 40%, #000 100%)" }} />
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, zIndex: 1 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: `linear-gradient(135deg, ${SK.accent}, ${SK.pop})`, display: "grid", placeItems: "center", color: SK.ink, fontSize: 26, fontWeight: 900, fontFamily: "Archivo Black" }}>张</div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)", letterSpacing: ".22em", fontWeight: 600 }}>HELLO · 张嘉豪</span>
              <Tag tone="pop" solid>实名认证 已通过</Tag>
              <Tag tone="ok" solid>FIS 认证</Tag>
            </div>
            <h1 className="archivo" style={{ margin: "6px 0 0", fontSize: 30, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1.05 }}>
              AI 经纪人为你做了一份 <span style={{ background: SK.pop, color: SK.ink, padding: "0 6px" }}>体检报告</span>
            </h1>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,.72)", marginTop: 6 }}>基于你已绑定的 5 个平台 · 7.8 亿次播放数据 · 近 24 个月作品 · 用时 2 分 14 秒</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ textAlign: "right", paddingRight: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.55)", letterSpacing: ".22em", fontWeight: 600 }}>AI 综合评分</div>
            <div className="archivo-black" style={{ fontSize: 76, fontWeight: 900, color: SK.pop, lineHeight: 1, letterSpacing: "-.04em", marginTop: 4 }}>
              92<span style={{ fontSize: 28, color: "rgba(255,255,255,.5)" }}>/100</span>
            </div>
            <div className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)", letterSpacing: ".18em", marginTop: 2 }}>单板 / 野雪垂类 · TOP 3%</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 16, padding: "20px 32px", minHeight: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, minHeight: 0 }}>
          <Panel title="能力四象限" mono="CAPABILITIES">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {subscores.map((s, i) => (
                <div key={i}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: SK.ink }}>{s.k}</span>
                      <span className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".06em" }}>· {s.sub}</span>
                    </div>
                    <span className="archivo-black" style={{ fontSize: 18, color: s.v >= 90 ? SK.accent : SK.ink, letterSpacing: "-.02em" }}>{s.v}</span>
                  </div>
                  <div style={{ height: 6, background: "#e4e6f0", borderRadius: 3, overflow: "hidden", position: "relative" }}>
                    <div style={{ width: `${s.bar}%`, height: "100%", background: s.v >= 90 ? SK.accent : "#0e1a26", borderRadius: 3 }} />
                    {[60, 80].map((m, k) => (
                      <span key={k} style={{ position: "absolute", left: `${m}%`, top: -2, height: 10, width: 1, background: "rgba(0,0,0,.15)" }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="平台绑定 · 数据源" mono="PLATFORMS · 5 / 6" right={<span className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".12em" }}>合计粉丝 28.4M</span>}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              {platformBinds.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: p.ok ? SK.panelAlt : "#f3eaf6", border: `1px solid ${p.ok ? SK.line : "#B56DB8"}`, borderRadius: 8 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 5, background: p.color }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: SK.ink, lineHeight: 1.2 }}>{p.p}</div>
                    <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".04em", marginTop: 1 }}>{p.h}</div>
                  </div>
                  {p.ok ? (
                    <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: SK.ink }}>{p.f}</span>
                  ) : (
                    <button style={{ fontSize: 10.5, fontWeight: 700, color: SK.accent, background: "transparent", border: `1px solid ${SK.accent}`, padding: "3px 8px", borderRadius: 5 }}>绑定 →</button>
                  )}
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, minHeight: 0 }}>
          <Panel title="商业潜力 · 估值带" mono="VALUE BAND">
            <div style={{ background: "#eef0fb", border: `1px solid #C1C2F3`, borderRadius: 8, padding: "12px 14px" }}>
              <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600 }}>单条内容 · AI 估价</div>
              <div className="archivo-black" style={{ fontSize: 32, color: SK.ink, marginTop: 4, letterSpacing: "-.03em" }}>
                ¥120k <span style={{ color: SK.ink3, fontSize: 18 }}>→</span> ¥240k
              </div>
              <div style={{ fontSize: 11.5, color: SK.ink2, marginTop: 4 }}>同档对标 <strong>张丁月 ¥168k / 米家和 ¥98k</strong></div>
            </div>
            <div style={{ marginTop: 12 }}>
              <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".18em", fontWeight: 600, marginBottom: 6 }}>过去 12 个月 · 接活节奏</div>
              <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 36 }}>
                {[1, 2, 3, 4, 2, 5, 3, 6, 4, 5, 7, 9].map((v, i) => (
                  <div key={i} style={{ flex: 1, height: `${v * 10}%`, background: i === 11 ? SK.accent : i >= 8 ? SK.ink : "#b3b8ce", borderRadius: 1 }} />
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span className="mono" style={{ fontSize: 9, color: SK.ink3 }}>2024-06</span>
                <span className="mono" style={{ fontSize: 9, color: SK.accent, fontWeight: 700 }}>本月 9 单</span>
              </div>
            </div>
          </Panel>

          <Panel title="受众画像" mono="AUDIENCE">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {audience.map((a: any, i: number) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 8, borderBottom: i < audience.length - 1 ? `1px dashed ${SK.line}` : "none" }}>
                  <span style={{ fontSize: 12.5, color: SK.ink2 }}>{a.k}</span>
                  {a.bar ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ display: "flex", width: 80, height: 6, borderRadius: 3, overflow: "hidden" }}>
                        {a.bar.map((b: number, j: number) => <div key={j} style={{ width: `${b}%`, height: "100%", background: a.colors[j] }} />)}
                      </div>
                      <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: SK.ink }}>{a.v}</span>
                    </div>
                  ) : (
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: SK.ink }}>{a.v}</span>
                  )}
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, minHeight: 0 }}>
          <Panel title="优势 · AI 标注" mono="STRENGTHS">
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {["户外/极限 · 真实场景，无摆拍，可信度极高", "粉丝消费力 Top 8%，高端户外品牌偏好", "出海潜力强（Instagram 1.5M · 英文内容能力）", "履约准时率 96%，超出平台中位 +14pp"].map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: SK.ok, flex: "0 0 auto", marginTop: 2 }}>{I.check}</span>
                  <span style={{ fontSize: 12.5, color: SK.ink, lineHeight: 1.55 }}>{s}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="短板 · AI 建议补强" mono="OPPORTUNITIES">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Gap k="TikTok 未绑定" v="出海合作需补" act="一键绑定" />
              <Gap k="直播经验偏少" v="近 90 天 0 场" act="预约直播孵化" />
              <Gap k="女性受众偏低" v="38% · 同档 52%" act="AI 内容建议" />
            </div>
            <div style={{ marginTop: 10, background: "#eef0fb", border: `1px solid #C1C2F3`, borderRadius: 8, padding: "9px 11px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: SK.accent }}>{I.spark}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: SK.ink }}>AI 经纪人 · 接下来 30 天建议</span>
              </div>
              <div style={{ fontSize: 11.5, color: SK.ink2, marginTop: 6, lineHeight: 1.55 }}>
                · 接洽 2 单女性向品牌（Lululemon / Athleta）<br />
                · 完成 1 场直播带货 · 解锁直播分（+5）<br />
                · 绑定 TikTok · 触达 1.5× 出海机会
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <div style={{ height: 84, borderTop: `1px solid ${SK.line}`, background: SK.panel, display: "flex", alignItems: "center", padding: "0 32px", gap: 18 }}>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: SK.ink }}>下一步 · 激活你的 AI 经纪人</div>
          <div style={{ fontSize: 11.5, color: SK.ink3, marginTop: 3 }}>AI 经纪人将代你筛选品牌邀约、自动议价、安排档期、跟进履约。永远在线，免费。</div>
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ background: "transparent", color: SK.ink2, border: `1px solid ${SK.line}`, padding: "11px 18px", borderRadius: 9, fontSize: 13, fontWeight: 600 }}>下载我的体检报告 PDF</button>
        <button style={{ background: SK.accent, color: SK.ink, border: "none", padding: "13px 22px", borderRadius: 9, fontSize: 14, fontWeight: 800, letterSpacing: ".01em", display: "flex", alignItems: "center", gap: 8, boxShadow: `0 6px 18px -6px ${SK.accent}aa` }}>
          {I.spark}<span>激活 AI 经纪人 · 立即开始接活</span> {I.arrow}
        </button>
      </div>
    </div>
  );
}

function Gap({ k, v, act }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: SK.panelAlt, border: `1px solid ${SK.line}`, borderRadius: 8 }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: SK.warn + "26", color: SK.warn, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800 }}>!</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: SK.ink }}>{k}</div>
        <div style={{ fontSize: 11, color: SK.ink3, marginTop: 1 }}>{v}</div>
      </div>
      <button style={{ fontSize: 11, fontWeight: 600, color: SK.ink, background: "#fff", border: `1px solid ${SK.line}`, padding: "5px 9px", borderRadius: 6 }}>{act}</button>
    </div>
  );
}
