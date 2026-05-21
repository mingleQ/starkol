import { SK, I, Sidebar, Topbar, AICopilot, Tag, MatchScore, Chip } from "@/components/sk";

export function BrandLibrary() {
  const filters = [
    { head: "品类", items: [ { k: "时尚运动", n: 1240, on: true }, { k: "户外/极限", n: 880, on: true }, { k: "专业运动", n: 654 }, { k: "城市运动", n: 412 }, { k: "水上运动", n: 187 } ] },
    { head: "平台", items: [ { k: "小红书", n: 2841, on: true }, { k: "抖音", n: 2654, on: true }, { k: "视频号", n: 1980 }, { k: "B 站", n: 1102 }, { k: "TikTok", n: 880 }, { k: "Instagram", n: 740 } ] },
    { head: "AI 标签", items: [ { k: "出海 · 双语", n: 412, on: true }, { k: "奥运冠军", n: 12 }, { k: "新晋达人", n: 528 }, { k: "高 ROI", n: 187 }, { k: "可签独家", n: 96 } ] },
  ];
  const kols = [
    { name: "张嘉豪", tag: "野雪 · 单板", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=70&auto=format", color: "#0e1a26", fans: "28.4M", price: "¥220k", score: 96, plat: "小红书 · 抖音 · 视频号", hot: true, status: "可对接" },
    { name: "张丁月", tag: "高山滑雪", img: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=600&q=70&auto=format", color: "#3a78ff", fans: "12.1M", price: "¥168k", score: 93, plat: "小红书 · 抖音", status: "档期紧" },
    { name: "贾俄仁加", tag: "越野跑", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=70&auto=format", color: "#2bd97f", fans: "9.6M", price: "¥120k", score: 90, plat: "小红书 · 视频号 · B 站", status: "可对接" },
    { name: "范可新", tag: "短道速滑", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=70&auto=format", color: "#ee6c3a", fans: "31.2M", price: "¥360k", score: 87, plat: "小红书 · 抖音", status: "竞品接洽中", warn: true },
    { name: "孙佳俊", tag: "游泳奥运冠军", img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=70&auto=format", color: "#0a2342", fans: "18.7M", price: "¥260k", score: 91, plat: "小红书 · 抖音 · 视频号", status: "可对接" },
    { name: "米家和", tag: "高尔夫", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=70&auto=format", color: "#1f9d55", fans: "4.8M", price: "¥98k", score: 88, plat: "小红书 · 视频号", status: "可对接" },
    { name: "陈佩娜", tag: "帆板 · 世界冠军", img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&q=70&auto=format", color: "#0e7c7b", fans: "6.2M", price: "¥110k", score: 85, plat: "小红书 · 抖音 · TikTok", status: "可对接" },
    { name: "林跃", tag: "跳水奥运冠军", img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=70&auto=format", color: "#a30f1a", fans: "22.4M", price: "¥320k", score: 86, plat: "小红书 · 抖音", status: "代言中" },
    { name: "李小鹏", tag: "体操 · 劳伦斯", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=70&auto=format", color: "#0e1a26", fans: "26.0M", price: "¥420k", score: 84, plat: "小红书 · 抖音 · 视频号", status: "可对接" },
    { name: "郑少忠", tag: "健美 · 世界冠军", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=70&auto=format", color: "#3a2b4a", fans: "3.4M", price: "¥68k", score: 82, plat: "小红书 · 抖音", status: "可对接" },
    { name: "叶沃诚", tag: "高尔夫", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=70&auto=format", color: "#1f9d55", fans: "2.8M", price: "¥58k", score: 79, plat: "小红书 · 抖音", status: "可对接" },
    { name: "福原爱", tag: "乒乓 · 世界冠军", img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=70&auto=format", color: "#a30f1a", fans: "14.8M", price: "¥240k", score: 83, plat: "小红书 · 抖音 · Ins", status: "出海热门" },
  ];
  const aiItems = [
    { time: "刚刚", tag: "PICKED", tone: "accent", text: "AI 已为你在 3,124 位达人中筛出 47 位「冬季单板/越野 · 高 ROI」候选。本页显示 Top 12。", action: "保存为「候选夹」" },
    { time: "2 分钟前", tag: "NEW", tone: "ok", text: "新增 6 位 出海·双语 达人本周入驻。AI 已自动加入你的候选范围。" },
    { time: "刚刚", tag: "WARN", tone: "warn", text: "范可新 正在与 竞品 Arc'teryx 接洽（AI 监测自公开信息）。如有意向建议尽快邀约。", action: "立即邀约" },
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
      <Sidebar items={NAV} active="find" role="brand" account={ACCOUNT} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar crumbs={["达人库", "智能筛选"]} status={{ text: "3,124 位 · AI 实时刷新", bg: "#0e1a26", fg: "#fff" }}
          action={<button style={{ background: SK.accent, color: SK.ink, border: "none", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{I.spark}<span>用 AI 写 brief</span></button>} />

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <aside style={{ width: 220, flex: "0 0 220px", borderRight: `1px solid ${SK.line}`, background: SK.panel, padding: "18px 14px", overflow: "hidden", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: SK.panelAlt, border: `1px solid ${SK.line}`, borderRadius: 8, padding: "7px 10px", display: "flex", alignItems: "center", gap: 7, color: SK.ink3 }}>
              {I.search}<span style={{ fontSize: 12 }}>姓名 / 项目 / 城市</span>
            </div>
            {filters.map((f, i) => (
              <div key={i}>
                <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".2em", fontWeight: 700, padding: "0 4px 6px" }}>{f.head.toUpperCase()}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {f.items.map((it: any, j: number) => (
                    <label key={j} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 6px", borderRadius: 6, background: it.on ? SK.panelAlt : "transparent", cursor: "pointer" }}>
                      <span style={{ width: 13, height: 13, borderRadius: 3, border: `1.5px solid ${it.on ? SK.accent : SK.line}`, background: it.on ? SK.accent : "transparent", display: "grid", placeItems: "center", flex: "0 0 auto" }}>
                        {it.on && <span style={{ color: "#0e1a26", fontSize: 8 }}>{I.check}</span>}
                      </span>
                      <span style={{ flex: 1, fontSize: 12, color: it.on ? SK.ink : SK.ink2, fontWeight: it.on ? 700 : 500 }}>{it.k}</span>
                      <span className="mono" style={{ fontSize: 10, color: SK.ink3 }}>{it.n}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <div className="mono" style={{ fontSize: 9.5, color: SK.ink3, letterSpacing: ".2em", fontWeight: 700, padding: "0 4px 6px" }}>价格带 · 单条</div>
              <div style={{ padding: "4px 6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: SK.ink, marginBottom: 4 }}>
                  <span className="mono" style={{ fontWeight: 700 }}>¥80k</span>
                  <span className="mono" style={{ fontWeight: 700 }}>¥280k</span>
                </div>
                <div style={{ height: 4, background: SK.line2, borderRadius: 2, position: "relative" }}>
                  <div style={{ position: "absolute", left: "12%", right: "32%", height: 4, background: SK.ink, borderRadius: 2 }} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: "auto", fontSize: 11.5, color: SK.ink3, padding: "8px", borderTop: `1px solid ${SK.line}` }}>
              <span style={{ color: SK.accent, fontWeight: 700 }}>3 个过滤器</span> · 命中 47 位
            </div>
          </aside>

          <div style={{ flex: 1, padding: "18px 22px 0", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h2 className="archivo" style={{ margin: 0, fontSize: 24, fontWeight: 900, letterSpacing: "-.01em" }}>
                  47 位达人 · <span style={{ color: SK.accent }}>AI 已为你排序</span>
                </h2>
                <div style={{ fontSize: 11.5, color: SK.ink3, marginTop: 3 }}>品类「时尚运动 + 户外/极限」· 平台「小红书+抖音」· AI 标签「出海·双语」</div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <Chip active>AI 推荐 ↓</Chip><Chip>粉丝 ↓</Chip><Chip>报价 ↑</Chip><Chip>档期</Chip>
                <span style={{ width: 1, height: 18, background: SK.line, margin: "0 4px" }} />
                <button style={{ width: 30, height: 28, border: `1px solid ${SK.line}`, borderRadius: 6, background: SK.panel, display: "grid", placeItems: "center", color: SK.ink }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="currentColor"/></svg>
                </button>
              </div>
            </div>

            <div style={{ flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, gridAutoRows: 218 }}>
              {kols.slice(0, 12).map((k, i) => <KOLCard key={i} k={k} />)}
            </div>
          </div>

          <AICopilot role="brand" items={aiItems} suggestions={["保存当前候选", "对比 Top 4", "生成 brief", "改筛选"]} contextLabel="达人库 · LL 视角" />
        </div>
      </div>
    </div>
  );
}

function KOLCard({ k }: any) {
  return (
    <div style={{ background: SK.panel, border: `1px solid ${k.hot ? SK.accent : SK.line}`, borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ height: 96, background: `linear-gradient(180deg, ${k.color}, ${k.color}cc), url(${k.img})`, backgroundSize: "cover", backgroundPosition: "center 30%", backgroundBlendMode: "multiply", position: "relative", padding: "8px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,.8)", letterSpacing: ".18em", fontWeight: 700 }}>{k.tag.toUpperCase()}</span>
          <MatchScore value={k.score} size={32} />
        </div>
        {k.hot && (
          <span style={{ position: "absolute", bottom: 8, left: 10, fontSize: 9, fontWeight: 800, letterSpacing: ".12em", padding: "2px 6px", background: SK.pop, color: SK.ink, borderRadius: 3 }}>AI · TOP MATCH</span>
        )}
      </div>
      <div style={{ padding: "10px 12px", flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: SK.ink }}>{k.name}</span>
          <Tag tone={k.warn ? "warn" : k.status === "代言中" ? "ink" : k.status === "档期紧" ? "warn" : "ok"}>{k.status}</Tag>
        </div>
        <div className="mono" style={{ fontSize: 10, color: SK.ink3, letterSpacing: ".06em" }}>{k.plat}</div>
        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 4, borderTop: `1px dashed ${SK.line}` }}>
          <div>
            <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em" }}>FANS</div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: SK.ink }}>{k.fans}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="mono" style={{ fontSize: 9, color: SK.ink3, letterSpacing: ".1em" }}>EST · 单条</div>
            <div className="archivo-black" style={{ fontSize: 14, color: SK.ink, letterSpacing: "-.02em" }}>{k.price}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
