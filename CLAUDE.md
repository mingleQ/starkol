# 星纪鲤 STAR KOI · 项目上下文

> 这份文件是给「新会话的 AI」看的上下文交接。Claude Code 启动时会自动加载本文件。

## 一、这是什么

**场序科技** 与 **星纪鲤** 合作，做一个 **AI-native 体育 MCN 双边平台** 的高保真**可点击 demo**。

- **双边**：一边品牌方入驻（发 Brief → 撮合 → 履约 → 复盘），一边运动达人/明星入驻（入驻 → 接单 → 履约 → 结算）；平台内由 **AI 经纪人** 提供撮合 / 提案 / 沟通 / 履约 / 复盘五项能力。
- **当前阶段目标**：给星纪鲤一套「能点、能看、有感知」的双边 demo，让他们先有体感；**先重点跑通哪个 MVP，等他们看完再定**。
- ⚠️ **措辞红线**：这是给合作方 / 产品视角看的，**不要出现「投资人」「融资」字眼**（早期有过投资人 demo 的版本，现已转向真实产品视角）。

## 二、现状

- 纯前端高保真，**全部 mock 数据**；没有真实后端 / AI / 登录 / 支付。
- 已做到「**真应用感 + 引导式演示**」：侧边栏可点跳转、底部角色切换、9 步引导带旁白。
- 最近一次 `npm run build` 通过（10 条路由全绿）。

## 三、技术栈 & 运行

- **Next.js 14.2.x（App Router）+ React 18 + TypeScript**，**纯内联样式**（无 Tailwind / 无 shadcn——设计稿就是内联样式，照搬最忠实）。
- 运行：`npm install && npm run dev` → `http://localhost:3000`（端口被占会自动 +1，之前实际跑在 3002）。
- 验证编译：`npm run build`。
- `tsconfig` 故意 `strict:false`，`next.config.mjs` 里 `ignoreBuildErrors / ignoreDuringBuilds = true`（移植优先，类型不卡构建）。

## 四、设计来源（重要）

- 设计稿来自 **Claude Design 的 handoff bundle**，用户通过 `https://api.anthropic.com/v1/design/h/<id>` 链接给我。
- 该链接 WebFetch 回来是 **gzip+tar 二进制**（不是网页）——做法：保存的 `.bin` → `gunzip` → `tar -xf` 解到 `/tmp` 再读里面的 `README.md` / `chats/` / `project/*.jsx`。
- bundle 里是 **React-UMD + Babel 浏览器原型 + Tweaks 设计工具脚手架**；我们的实现是把它**重建为生产 Next.js**，**丢掉 Babel/Tweaks/DesignCanvas 这些设计工具产物**（README 明确说原型不是生产代码，按视觉重建即可）。
- 最新 bundle 还含 **星纪鲤 VI 手册 PDF + 正式 logo PNG**。

## 五、品牌设计系统（已切到星纪鲤正式 VI）

全部 token 在 `components/sk.tsx` 的 `SK` 对象：
- accent 深青蓝 `#09638A`、pop 莫兰迪紫 `#B56DB8`、淡紫 `#C1C2F3`(popSoft) / panelAlt `#eceefa`
- ink `#0a1a28`、bg `#f3f5fa`、panel `#fff`、line `#dde0ee`
- 字体：`Noto Sans SC` + `Archivo` / `Archivo Black` + `JetBrains Mono`（layout.tsx 里通过 Google Fonts link 引入）
- logo：`public/assets/logo-mark.png`、`logo-lockup-h.png`、`logo-lockup-v.png`；深色背景上用 `filter: invert(1)` 反白（见 `SKMark` / `SKLockup`）

## 六、项目结构

```
app/
  layout.tsx              根布局，引 globals.css + 挂 <DemoChrome/>
  globals.css             reset + .mono/.archivo/.archivo-black 字体类
  page.tsx                门户/平台地图（双角色入口 CTA + 8 屏卡片）
  onboarding/page.tsx     ① 达人入驻
  brand/dashboard|brief|library|recap/page.tsx   ②③④⑤ 品牌端
  talent/dashboard|deal-room/page.tsx            ⑥⑦ 达人端
  platform/page.tsx       ⑧ AI 商业化中台
components/
  sk.tsx                  共享模块（见下）
  DemoChrome.tsx          "use client" 全局演示工具条 + 9 步引导（底部固定）
  screens/*.tsx           8 个屏组件（从 bundle 的 *.jsx 1:1 移植）
public/assets/            3 个 logo PNG
index.html                独立对外 Hero 主页（vanilla JS，更早任务的产物，Next 不加载它）
DESIGN_BRIEF.md           更早给设计的需求文档（v2.0 双边平台定位）
```

`components/sk.tsx` 导出：`SK`（调色板）、`I`（图标集）、`SKMark`/`SKLockup`、`Sidebar`/`Topbar`/`AICopilot`、`Avatar`/`BrandMark`/`StatusDot`/`Tag`/`MatchScore`、`Panel`/`Chip`/`SectionHead`、`ScreenStage`（全屏外壳）。

## 七、8 个屏（黄金路径）

① `/onboarding` 达人入驻 · AI 体检报告 92/100
② `/brand/dashboard` 品牌工作台（KPI + 进行中合作 + AI 推荐达人）
③ `/brand/brief` 发布需求 + AI 实时撮合（Top4 + 3 套组合）
④ `/brand/library` 达人库（筛选 + 卡片墙）
⑤ `/brand/recap` 数据复盘（漏斗实际vs预测 + AI 起草下季 brief）
⑥ `/talent/dashboard` 达人工作台 + 机会收件箱（收益在前）
⑦ `/talent/deal-room` Deal Room 履约（AI 居中沟通 + 资金托管 T+3）
⑧ `/platform` AI 商业化中台（五能力卡 + SVG 数据流动画 + 实时事件流 + 6 大数据资产）

## 八、关键约定 / 决策

- 8 个屏几乎都是 **server component**（无 hooks、纯渲染 mock）；**只有 `DemoChrome` 是 client component**（用 usePathname/useRouter）。
- **侧边栏导航不改各屏文件**——在 `sk.tsx` 的 `Sidebar` 里用 `NAV_ROUTES` 把 nav key 映射成真实路由。
- 每个屏是固定 **1440×900 画板**，`ScreenStage` 居中全屏呈现（已去掉早期的「画板+返回」外壳）。
- **达人端价值排序：钱在前，AI 在后**（达人首页头条是收益数字，AI 经纪人作为「是谁帮你做到的」承接在下，绝不把 AI 头像当封面）。
- **AI 经纪人 = 永远在线的助手（augmentation）**，文案别写「取代/替代经纪人」。
- **三类资源都要露脸**：运动员 / 赛事 IP / KOL，别做成单一达人库。
- 真实姓名：设计 bundle 里已用了 12 位真实运动员（范可新/李小鹏/林跃/孙佳俊/张嘉豪/米家和/贾俄仁加/郑少忠/陈佩娜/叶沃诚/张丁月/福原爱），其中 **林跃/李小鹏/范可新/张嘉豪是星纪鲤明确的独家签约明星**——沿用设计稿即可。

## 九、待办 / 可选下一步

- 把 **AI 打字 / 撮合实时刷新** 做成真动效（目前是静态 mock 呈现）。
- wire 屏内关键 CTA 按钮（目前多为视觉，导航主要靠侧边栏 + 引导）。
- 把 `index.html` 的对外 Hero 并入 Next 作为 `/` 营销页（当前门户是平台地图）。
- 真实产品层（MVP 之后）：登录 / 双边账号 / 资源库管理 / 第三方数据接入 / AI 撮合逻辑 / 消息系统 / 资金托管 / 复盘生成 / 后台。

## 十、协作 & 环境提醒

- **用户对成本敏感**：大改动请精准编辑、避免反复重写大文件；上下文变重时建议开新会话。
- 环境装了 **GateGuard hook**：每次 bash / edit / write 前会要求先「陈述事实」（当前请求一句话 + 该操作产出什么 / 是否破坏性 / 引用用户原话）。照做即可，destructive 命令（rm 等）需额外给回滚方案。
- 工作目录 `/Users/miles/changxu/project/aimcn`，**不是 git 仓库**（greenfield 起的）；如需版本管理可 `git init`。
