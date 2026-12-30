## 1.36.18

- 适配 DSH 0.4.0-rc.2（运行时升级到 0.4.0-rc.2 / cordis 4.3.0 后，旧 `engines.dsh: "^0.3.0-rc.2"` 使插件被主机的 `incompatible-version` 闸门拒绝加载）：
  - `engines.dsh` 改为 `^0.4.0-rc.2`；peer `@deepseek-ai/dsh-client-ui-conversation` 同步到 `^0.4.0-rc.2`；`react` peer 保持 `^19.3.1`（0.4.0-rc.2 客户端内置 React 仍为 19.3.1）。
  - 对照 0.3.0-rc.2 → 0.4.0-rc.2 的升级指引与本机运行时源码复查插件用到的 API：`ctx.effect`、`ctx.webServer.register`（仍支持 kind: prefix）、`ctx.tools.register`（`parameters` 仍原样作为 input_schema）、`ctx.slots.inject/register`、`ctx.locale.getLocale`、`ctx.get("sessions")` → `sessions.list.getSnapshot()` / `sessions.binding(id).session.prompt(content, mode)`、`layout.selectPanel(null)` 与 `window.__ModuleLoader__.load` 均仍在；未使用被移除的 session/page、session/search 一元端点、timer、workspace、agentLoop 等接口，因此本版只有版本范围与文档更新，无渲染或业务代码改动。
- 市场条目（`docs/market-entry*.json`、`docs/hub-registry.json`）的 `verified` 与描述里的「已适配 …」同步更新为 `0.4.0-rc.2`；`docs/RELEASE.md`、`README.md` 与本目录同步。
- `test/compat.test.mjs` 的版本锚点更新为 `0.4.0-rc.2`。

## 1.36.17

- 版本号补丁：把 staged 队列里的 1.36.16（适配 DSH 0.3.0-rc.2）一并提升上线，本版无功能变更。

## 1.36.16

- 适配 DSH 0.3.0-rc.2（运行时升级到 0.3.0-rc.2 / cordis 4.2.0 后，插件此前因 `incompatible-version` 无法加载）：
  - `package.json` 新增 `engines.dsh: "^0.3.0-rc.2"` —— DSH 0.3.0 的兼容性闸门优先读 `engines.dsh`（`includePrerelease` 参与判定，`^0.3.0-rc.2` 排除 0.2.x 与 0.4.x）；同时把 peer `@deepseek-ai/dsh-client-ui-conversation` 同步到 `^0.3.0-rc.2`，`react` peer 从 `>=18.0.0` 提高到 `^19.3.1`（DSH 0.3 客户端只提供 React 19.3；本插件只用 `createElement` 与 hooks，无需改渲染代码）。
  - `design_md` 工具的 `parameters` 改为标准 JSON Schema 对象（`{ type: 'object', properties, required: ['action'] }`）。`ToolDefinition.parameters` 会被原样作为 `input_schema` 发给模型，旧写法（属性表 + 每个属性上的 `required: true`）是从 `defineTool` 的入参误搬过来的；0.3.0 的 `dsh-tools` 仍不做转换。
- 市场条目（`docs/market-entry*.json`、`docs/hub-registry.json`）的 `verified` 与描述里的「已适配 …」同步更新为 `0.3.0-rc.2`。
- 新增 `test/compat.test.mjs`（3 项）：清单声明的版本范围、`design_md.parameters` 为对象根 JSON Schema、输出 schema 仍为对象根。

## 1.36.15

- 版本号补丁：把 staged 队列里的 1.36.14（README 截图更新）一并提升上线，本版无功能变更。

## 1.36.14

- README 的列表页与内容页截图换成只含面板、不带左侧栏的新版（`docs/screenshots/list.jpg` 2314×1812、`detail.jpg` 2199×1906）。
- 插件详情页配图 `locale/list.svg` 同步用新列表页截图重新生成（640×501，仍是自包含 SVG，无外部资源）。

## 1.36.13

- 版本号补丁：把 staged 队列里的 1.36.12（store 不再持久化用户需求文本）一并提升上线，本版无功能变更。

## 1.36.12

- 安全修正（社区维护者 polang233 反馈）：`/api/design-md/store` 不再持久化用户填写的需求文本。此前 `sanitizeLast()` 会把需求截断 200 字写进 `$DSH_HOME/dsh-design-leapavid/store.json`，而该字段在界面上只写不读（上次生成徽标只用字数、载体、用途），属无谓留存 —— 现已整条移除，旧文件里已有的 `requirement` 会在下次读取时被丢弃。
- 新增一条守卫测试，断言需求文本不会被写进磁盘。

## 1.36.11

- 版本号补丁：把 staged 队列里的 1.36.10（详情长文加列表页截图）一并提升上线，本版无功能变更。

## 1.36.10

- 插件详情长文（`locale/detail.zh.md` / `locale/detail.en.md`）在简介后插入一张列表页截图：`locale/list.svg` 是自包含 SVG（内嵌 1280px 宽的 JPEG data URI，208 KiB），随包发布（`files` 增加 `locale/*.svg`）。文档与图片同目录、相对路径引用，符合 DSH 插件详情页的图片约定。

## 1.36.9

- 版本号补丁：把 staged 队列里的 1.36.8 一并提升上线（npm 首版发布走 staging 队列时，需要再发一个更高版本才会进入可见列表）。1.36.8 的 peer 修正内容见下一条，本版无功能变更。

## 1.36.8

- 按 awesome-dsh-plugin `contributing.md` 的 peer 规则修正 `peerDependencies`：`@deepseek-ai/cordis` 由 `>=4.0.0` 改为带显式预发布分支的 `>=4.0.0-rc.1 <4.1.0 || >=4.1.0-rc.1 <4.2.0 || >=4.2.0-rc.1 <5.0.0-0`（原来的裸范围会静默排除一切 `4.x` 预发布版，用户 `npm install` 时会撞 `ERESOLVE`）。
- 补声明 `@deepseek-ai/dsh-client-ui-conversation` 为 peer（`dsh.client.inject` 里用到了它），范围 `^0.2.2-rc.2`，与同生态插件一致。

## 1.36.7

- 重写插件详情页文案（`locale/detail.zh.md` / `locale/detail.en.md`）：补齐**三种载体**（网页 16:9、幻灯片 16:9 五页、信息图 4:3）、信息图四组参数（图表 / 版式 / 比例 / 信息块密度）、幻灯片用途与密度、右栏「规范明细」五个切换、缩略图懒渲染、分类 chip 计数、「上次生成过 · 字数」徽标，并说明海报入口暂未开放。
- 数据存放口径改为现状：收藏 / 最近使用 / 上次生成存在宿主 `$DSH_HOME/dsh-design-leapavid/store.json`（`/api/design-md/store`），`localStorage` 仅作缓存与首迁，旧键 `dsh-design-md:v1` 自动兼容。

## 1.36.6

- 市场条目切到 **npm 源**：`docs/market-entry.json` 改为 `source: npm` + `npm: dsh-design-leapavid`，GitHub 源变体移到 `docs/market-entry.github.json`（不支持 npm 源的清单可用），`docs/hub-registry.json` 按 npm 条目重建。
- 按 dsh-m [registry-copy-guide](https://github.com/iasiv5/dsh-m/blob/main/docs/registry-copy-guide.md) 校正字段：描述压到 45.5 全角当量并去掉需要保鲜的「84 套」；`tags` 4 个功能词；新增 `verified: ["0.2.2-rc.3"]` 与「已适配 …，详见仓库」句式；`icon` 用 jsDelivr 浮动大版本 `@1`；去掉 registry 里不存在的 `version` 字段。
- 新增 `docs/market-entry.line.txt`：`registry.json` 用的紧凑单行片段，上游 PR 直接追加即可（不触发整库重排）。
- 新增 `test/market-entry.test.mjs`（7 项守卫：宽度预算、禁精确数字、tags 规则、schema 键、source 自洽、verified 与描述尾巴、icon 形态、两个变体一致、hub 预演同步），`npm test` 35 pass。

## 1.36.5

- 内容与 1.36.4 完全一致，差异只有版本号与本节说明（纯发布操作）。
- 本次发布触发了 npm 对先前 staged 版本的提升：`1.36.3` / `1.36.4` / `1.36.5` 依次上线，`latest` 现指向 `1.36.5`；GitHub tag 与 Release 同步到 v1.36.5。
- 卫生处理：`0.0.0-stage`（npm 为全新包名创建的占位版本）与 `1.36.3` 已 `npm deprecate`，提示安装 latest。

## 1.36.4

- 发布用版本号从 1.36.3 提到 1.36.4：npm 对全新包名的**首个版本**会先放进 staged 队列，1.36.3 因此卡在队列里（注册表只显示 `0.0.0-stage` 占位、`npm stage list` 看不到条目）；改用新版本号直接发布可绕开该队列。
- 代码与内容与 1.36.3 完全一致，无功能改动。

## 1.36.3

- README 截图从 7 张收敛为 2 张（列表页 + 内容页），其余五张从正文移除，文件仍留在 `docs/screenshots/` 供市场条目引用。
- 两张图都换成当前 UI 的截图：列表页可见分类计数（`全部 84`、`品牌官网 · 21` …）与三载体切换；内容页可见「上次生成过 · 7 分钟前 · 3457 字」徽标、信息图四栏 16:9 预览与右栏表单。
- 内容页段落按当前布局重写（产出形态 / 用途、图表与版式 / 比例 / 密度、适合 · 避免、设计要点、规范明细五切换）。

## 1.36.2

- **发布就绪**：`package.json` 增加 `publishConfig`（`access: public` + 官方 registry）与 `prepublishOnly: npm test`，`npm pack` 清单核对为 182 文件 / tarball 856KB / 解包 3.75MB，`build/` `docs/` `test/` 均不入包。
- **仓库转为 public**：<https://github.com/magiccyclingz/dsh-design-leapavid>，选型清单（dsh-m）原先「仓库必须公开」的硬阻塞解除；GitHub 简介与 topics 同步为三载体口径。
- 文档更新：README「安装」补三种装法（本地目录 / GitHub tag / npm），`docs/RELEASE.md` 第 5 节改成「只差 `npm login`」的两步清单，第 8 节按已公开现状重写。

## 1.36.1

- 修复「★ 收藏」筛选不刷新：`filtered` 的 `useMemo` 依赖补上 `favTick`，点亮/取消星标以及宿主侧收藏恢复后列表与计数都会立刻更新。


## 1.36.0

- **收藏 / 最近使用 / 上次生成改为宿主侧持久化**：桌面版每次启动都会换端口，`localStorage` 按 origin 隔离，重启后收藏必然清空。现在真实数据存在 `$DSH_HOME/dsh-design-leapavid/store.json`（默认 `~/.dsh/...`），`localStorage` 仅作即时缓存与首次迁移来源。
- 新增 `GET /api/design-md/store` 与 `POST /api/design-md/store`：读取与写入都做白名单校验（slug 正则、`at` 必须正数、`fav` ≤200 / `recent` ≤12 / `last` ≤200），写入走「临时文件 + rename」原子替换并按队列串行，避免多标签页互相覆盖。
- 升级后首次打开面板时，若宿主文件为空而浏览器里已有数据，会自动把旧收藏整体上传，无需手工处理。



## 1.35.0

- **安装标识整体迁移**：npm 包名、cordis 插件 id、profile 条目（`include:dsh-design-leapavid`）、GitHub 仓库与文档链接全部从 `dsh-design-md` 改为 `dsh-design-leapavid`，与展示名 `DSH-Design-LeapAvid` 对齐。
- 本地数据向后兼容：收藏 / 最近使用 / 上次生成仍写在 `localStorage`，新键为 `dsh-design-leapavid:v1`，读不到时自动回落到旧键 `dsh-design-md:v1`，升级后收藏不会丢。
- 已装实例需要一次重装（`plugin_manager remove_bundle` → `install_bundle target=<本仓库路径>`），此后重载目标为 `include:dsh-design-leapavid`。


## 1.34.1

- 信息图内容页的预览改为**自适应宽度**：取消原先按画布比例（1:1 700px / 4:3 800px / 3:4 580px / 16:9 880px / 9:16 430px）的限宽，与网页、幻灯片一致吃满左栏宽度（实测四栏 16:9：895×524，容器 `max-width: none`）。
- 随之移除 React 侧注入的 `--dm-info-w` CSS 变量；竖版比例（3:4 / 9:16）在宽栏下会变得更高，需要时可再加视口高度上限。


## 1.34.0

- 插件改名：英文名 **DSH-Design-LeapAvid**，中文名 **LeapAvid 设计风格库**。侧栏入口与面板标题、locale 元数据、cordis 条目展示名、上架条目 `name`、README 标题全部同步。
- 安装标识保持不变（npm 包名 `dsh-design-md`、ModuleLoader id、cordis `id`、`localStorage` 键 `dsh-design-md:v1`），因此已装实例、收藏与最近使用记录、`plugin_manager` 目标名都不受影响；`test/client.test.mjs` 对 `id: 'dsh-design-md'` 的断言继续通过。
- `package.json` 描述与 `locale` 描述改写为三载体（网页 / 幻灯片 / 信息图）口径，并点明新名。


## 1.33.5

- 上架条目按 dsh-m 的 registry 文案规范重写：来源改 `github`（精选清单已有 github 源条目，dsh-m 锁 tag 的 commit 安装，因此**不必先发 npm**）；description 压到 40 全角当量（上限 60）；tags 收敛为 4 个功能词；三方条目不留 `verified`；去掉依赖 npm 的 jsDelivr 图标；`alsoCategories` 里非法的 `claude-picks` 换掉。
- 新增 `docs/market-entry.npm.json`（npm 发布后的备用变体）与 `docs/hub-registry.json`（可直接 `file://` 挂进 dsh-m 设置做本地预演）。
- `docs/RELEASE.md` 第 8 节重写：写明唯一硬阻塞是仓库仍为 private，给出「仓库转 public + 打 release + 提 PR」三步命令，并把 npm 路线降为备选。


## 1.33.4

- 文档整体重写：`README.md` 补齐信息图（4 版式 × 5 比例 × 2 密度、6 种图表、几何全部由品牌 token 驱动）、三种载体产物表、右栏五个规范切换按钮、缩略图懒加载、分类计数与「上次生成过」徽标、海报暂时下线的说明，并新增信息图列表页与内容页两张截图。
- 上架条目更新：`docs/market-entry.json` 换成真实仓库 `magiccyclingz/dsh-design-md`，描述补信息图与三载体，tags 增加「信息图」。
- 发布清单刷新到 1.33.3 口径：`npm pack` 实测 182 文件 / 831 KB / 解包 3.74 MB；如实记录 npm 仍 404、本机未登录 npm、精选清单 `iasiv5/dsh-m` 尚无本插件条目，并补上一步到位的发布命令。
- `package.json` 补 `homepage` / `repository` / `bugs`。


## 1.33.3

- 列表引导文案再收一版：「84 套真实品牌的设计语言，选一套当起点，说清需求，直接出你的网页、幻灯片与信息图。」——「真实品牌」点明库的来源，「选一套当起点」降低动手门槛，结尾把三种可交付形态说全（信息图也在列，与右栏载体一致）。英文同步。


## 1.33.2

- 重写列表页标题下的引导文案：从「token 现场渲染 / 不是截图」的技术说明，改成「84 套品牌设计风格，挑一套最接近的，写清楚你要做什么，就能快速做出自己的设计作品」——先把「挑一套 + 说清需求 → 出作品」这条路径讲清楚；英文同步改写，`pageLede`（整页版）一并更新为「不用从空白页开始」的口径。


## 1.33.1

- 隐藏「海报」载体入口（`STRING_SURFACES` 去掉 poster）：海报的版式与交付物还没定稿，先不对外暴露；渲染链路与宿主 `surface=poster` 接口全部保留，后续放开只需恢复一行配置。
- 列表页分类筛选显示数量：`内容平台 · 9`、`品牌官网 · 21`……「全部 84」与「★ 收藏 n」保持一致口径。
- 详情页「上次生成过」徽标补上提示词字数，并在载体不同时标出上次的载体（例：`上次生成过 · 7 分钟前 · 信息图 · 3457 字`）；同载体时不重复载体名。

## 1.33.0

- 修复：海报（poster）入口恢复。`STRING_SURFACES` 之前漏了 `poster`，导致详情页顶部只有「网页 / 幻灯片 / 信息图」三个载体，海报链路（`posterHtml`、`ART_BUILDERS.poster`、`HOST_SURFACE.poster`、宿主 poster surface）一直存在却点不到。
- 修复：海报提示词不再混入 `## 图表规范`（单张海报没有数据图，规则只会干扰排版）。
- 修复：`POST /prompt` 对未知 `surface` 返回 400 `unknown surface`，不再静默回落到网页（`surface` 传原型键如 `constructor` 同样被拒，且响应体不含内部路径）。
- 修复：海报的右栏不再显示「用途」与「密度」（单张海报没有页面结构），底部说明改为 `poster.html` 的交付描述。
- 修复：海报预览的 6 张构图草图由 3 列改为 2 列（895px 画布下每张约 440px 宽，标题可读）。
- 修复：导出成功 toast 不再重复动词（原先读作「已复制 复制 CSS 变量」，现在读作「已复制 CSS 变量」）。
- 测试：host 用例补上「未知 surface 400」「海报提示词不含图表规范」两条断言，23 项全绿。

## 1.32.4

- 「图表」选择收进信息图：网页与幻灯片右栏都不再显示图表选项，生成时一律按「自动选择」挑图表（信息图里选过的折线/环形不会带到 deck 与页面）。
- 随图表选项一起下线「预览是排版示意」的灰字提示（现在只有信息图显示图表，提示已无意义）。

## 1.32.3

- 网页内容页右栏不再显示「图表」选择：网页预览是排版示意，图表选项对网页没有意义（生成时仍按自动策略挑图表）。幻灯片保留图表选择与「幻灯片预览是排版示意」的说明，信息图保留图表选择。
- 修正图表区块的载体判断：载体内部 key 是 `page`（不是 `web`），此前判断永远不成立，所以网页照样显示图表。
## 1.32.2

- 列表缩略图的懒加载在切换载体（网页 / 幻灯片 / 信息图）时重置：此前已经渲染过的卡片会把 `visible` 状态带走，切一次载体就把所有滚过的卡片一次性重建（实测滚到底后切到幻灯片要重建 84 张、DOM 节点 1.2 万）。现在按载体重建占位符，只渲染视口附近那一批。
## 1.32.1

- 「规范明细」切换出来的内容并回同一张卡片里：此前五段内容浮在卡片外、没有容器，现在选项卡与内容同处一个边框内，中间用一条分隔线衔接。
## 1.32.0

- 信息图详情页默认按「四栏模板 + 16:9」打开：四栏自成版式、16:9 最接近成品画幅，进页即可看到接近交付的长相。
- 右栏「规范明细」由可折叠卡片改成切换按钮：配色 / 排版要求 / 形状与间距 / 组件样例 / 导出 token 五段一次只显示一段（3 列胶囊，当前段反色）。
- 段内重复的小标题去掉（标题已在按钮上），右侧只保留色值计数；右栏总高从 3333 降到 1995。
# 更新日志

本文件遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 格式，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.14.0] - 2026-11-18

### 新增（deck 密度档 + 浅深双主题）

- 幻灯片表单新增「密度」三档：宽松 / 标准 / 信息密集，对应不同字号与信息预算，选中后提示词里多出一段「## 版式密度」。
  - 宽松：标题 88–96px、正文 18px、每页 ≤2 块，留白三成以上（发布会、路演大屏）
  - 标准：标题 72–80px、正文 16px、每页 ≤3 块（通用对外 deck）
  - 信息密集：标题 56–64px、正文 15px、每页 ≤4 块（内部汇报、评审会）
- 宿主校验 `density`，非法值回落 `standard`，并在响应里回显实际使用的档位。
- deck 交付要求新增浅深双主题：同一份 `deck.html` 内置 `:root` 与 `:root[data-theme="dark"]` 两套变量、默认跟随 `prefers-color-scheme`、右上角提供手动切换按钮。
- host 测试补密度档与主题三组断言。

## [1.13.0] - 2026-11-18

### 变更（deck 版式规范 + 实跑修正）

- 幻灯片交付要求补三条版式规范：画布按 1600×900 设计并等比缩放、正文 ≥16px 注释 ≥12px、每页至多 3 个信息块且垂直居中。起因是按融资 deck 真跑一遍，生成物把网页的 14px 正文直接搬进 16:9，且内容堆在顶部、下半页空掉。
- 有「页面结构」的 deck 现在按结构逐页生成，不再强行塞 1 页目录 + 1 页封底（此前与结构里 5 页大纲冲突）。
- host 测试补一条断言：deck 提示词须含 1600×900 版式约束。

## [1.12.0] - 2026-11-18

### 变更（用途选择 + 两种新 deck + 布局调整）

- 表单标签「页面结构」改为「用途」：网页是可交付的页面类型，幻灯片是这套 deck 的用途，选择逻辑不变。
- 新增「融资 deck」：封面 / 市场 / 产品与增长 / 团队 / 融资用途；新增「培训 deck」：封面 / 目标 / 知识点 / 示例与练习 / 回顾。
- 幻灯片用途 chips 变为 不限 / 标准 / 提案 / 汇报 / 产品 / 融资 / 培训，超过一列时自动换行（`.dm-seg-form{flex-wrap:wrap}`）。
- 「导出 TOKEN」卡片挪到右栏最底部（组件样例之后），不再插在适合·避免与设计要点之间。
- host 测试补融资、培训两条断言，共 23 例。

## [1.11.0] - 2026-11-18

### 新增（deck 预设说明 + 产品 deck）

- 新增「产品 deck」预设：封面 / 现状 / 产品能力 / 实测与口碑 / 价格与行动，面向发布会与上线宣讲（`STRUCTURES.product`，`surface:'slides'`）。
- 四个 deck 预设都能看到自己的说明：选中后 chips 下方出现一条说明条，写明五页结构与该套适合什么场合；鼠标悬停 chip 也有同一段说明的 tooltip。
- 幻灯片结构 chips 变为 不限 / 标准 deck / 提案 deck / 汇报 deck / 产品 deck；网页侧仍是 不限 / 落地页 / 定价页 / 控制台 / 博客。
- host 测试矩阵补 product 用例（提示词须含「行动号召」），共 23 例。

## [1.10.1] - 2026-11-18

### 修复

- 切换产出形态（网页 ⇄ 幻灯片）时把页面结构重置为「不限」，避免结构 chips 停在上一载体的选项上显示为空选；宿主侧的结构回落之前只做了提示词兜底，现在是 UI 与提示词一起对齐。

## [1.10.0] - 2026-11-18

### 新增（右栏随载体切换）

- 内容页右栏按当前载体换一套表单：网页是「落地页 / 定价页 / 控制台 / 博客」，幻灯片是「标准 deck / 提案 deck / 汇报 deck」，切换产出形态时结构重置为「不限」，不会跨载体残留。
- 幻灯片的结构预设各带 5 页大纲（封面 / 主张 / 目录 / 数据 / 速览；提案与汇报换成问题-方案-证据-下一步、结论-过程-数据-计划），注入提示词的「## 页面结构」段落。
- 宿主按载体族校验结构：`web` 选到 deck 预设、`slides` 选到网页预设时自动退回「不限」，不把页面大纲写进幻灯片提示词。
- 表单下方新增说明：网页会生成单文件 `index.html`（CSS/JS 内联、亮暗两套 token），幻灯片会生成单文件 `deck.html`（16:9、5 页一套、方向键翻页、右下页码）。
- 需求输入框的占位示例随载体切换（deck 用「5 页发布 deck」这类示例）。
- 配色色盘放大：色块 20px → 44px（圆角 10px），色名与 hex 字号同步上调，两列间距放宽。

## [1.9.3] - 2026-11-18

### 变更（幻灯片去渐变）

- 幻灯片预览里的色块全部改为规定的纯色 token，不再使用任何渐变：
  - 第 2 页三块面板：`our mission` = 强调色实底，`our vision` = `ink` 实底，`our values` = `surface` 实底（文字分别取强调色反色 / `bg` / `ink`）；
  - 第 3 页目录右侧满幅面板：强调色实底；
  - 第 5 页拼贴图块：按 `accent` / `surface` / `ink` 三种实底轮换，文字颜色随底色切换。
- 实测 `.dm-art` 内所有元素 `background-image` 中不再含 `gradient`（计数 0）。

## [1.9.2] - 2026-11-18

### 文档

- README「界面」一节补幻灯片预览：封面 / 目录 / 数字三页（`docs/screenshots/deck-{1,2,3}.jpg`），并说明 5 页一套的结构。
- 顺手修了幻灯片里的两处渲染问题：第 2 页与数字页的说明文案取错字段（`summary` → `lede`，之前是空白）；圆角 / 间距 / 字号卡片的值重复带单位（`14pxpx`）。

## [1.9.1] - 2026-11-18

### 文档

- README 增加「界面」一节，插入列表页与内容页截图（`docs/screenshots/list.jpg`、`detail.jpg`），并补两句说明。截图不进 npm 包（`files` 未包含 `docs/`）。

## [1.9.0] - 2026-11-18

### 变更（收口）

- 内容页标题区去掉「来源 getdesign.md/<slug>」外链，只保留分类；预览内其余 `getdesign.md` 文案一并清掉（网页预览按钮改「查看 DESIGN.md」，页脚、幻灯片封面与页脚、海报页脚改用分类名 / 品牌名，导出文件里的注释只留「design tokens」）。
- 文档与实现对齐：`README.md` 功能表按当前能力重写（两种载体、星标收藏与「最近」、懒渲染、页面结构预设、再改一版、导出 token、相近的风格）；`locale/detail.zh.md` 与 `locale/detail.en.md` 去掉第三方中文元数据来源与海报相关表述，补「页面结构与迭代」「收藏与最近」「导出 token」；`locale/{zh,en}.json` 的 `meta.description` 重写；`docs/RELEASE.md` 自检清单与 `docs/market-entry.json` 的市场条目同步为两形态。

## [1.8.2] - 2026-11-18

### 变更

- 预览内其余 `getdesign.md/...` 文案一并去掉：网页预览的 CTA 改为「查看 DESIGN.md」，页脚右侧改为分类名；幻灯片封面右上角与页脚、海报页脚改成「分类 / 品牌」；导出的 `tokens.json` 与 CSS 注释只保留「design tokens」描述。

## [1.8.1] - 2026-11-18

### 变更

- 内容页标题区去掉「来源 getdesign.md/<slug>」外链，只保留分类（如「品牌官网」），避免把用户带离面板。

## [1.8.0] - 2026-11-18

### 新增

- **页面结构预设**：表单新增「不限 / 落地页 / 定价页 / 控制台 / 博客」五段 chips，Host 会把对应区块清单以「## 页面结构（按此顺序排布）」写进提示词（定价页 = 首屏 + 三档价格卡 + 功能对比 + FAQ + 底部 CTA）。
- **导出 token**：详情页「导出 token」卡片提供三个入口——复制 CSS 变量（`--dm-*`）、下载 W3C tokens.json、复制 Tailwind `theme.extend` 片段。
- **收藏与最近**：卡片右上角星标、详情标题旁星标；列表 chips 前置「★ 收藏 N」「最近 N」两个过滤视图；状态存在 `localStorage`（键 `dsh-design-md:v1`），刷新后保留。
- **相近的风格**：详情底部一条 85px 高的横向卡片条，按画布亮度 / ink / 色相 / 圆角 / 间距 / 字体类别 / 明暗极性算距离，取最近 4 个，点一下就切过去。
- **多轮迭代**：发送成功后出现「再改一版 / 换风格重做」，前者把需求预填成「在上一版基础上调整…」，并把上次产物路径通过 `previous` 传给 Host。
- **生成回填**：发送时记录 slug + surface + 时间，再进该风格时标题区显示「上次生成过 · N 分钟前」。
- **缩略图懒渲染**：卡片的预览用 IntersectionObserver（`rootMargin: 700px`）按需渲染，未见过的卡片先显示 canvas/accent 双色骨架，首屏只渲染约 8 张。

### 修复

- README、`locale/detail.zh.md` 与面板文案统一为「网页 + 幻灯片两种载体」（海报已隐藏），并补充导出 token、相近风格的说明。

## [1.7.1] - 2026-11-18

### 变更

- 本版暂时隐藏「海报」载体：列表与内容页的形态切换只剩「网页 / 幻灯片」，生成表单的产出形态同步只保留这两项，首页说明文案改为「网页与幻灯片两种载体」。
- 海报的六种版式模板（上下 / 左右 / 对称 / 对角 / 四角 / 留白）仍保留在代码里（`posterHtml` 与 `ART_BUILDERS.poster`），只是入口收起；恢复时把 `STRING_SURFACES` 里的 `poster: true` 加回即可。

## [1.7.0] - 2026-11-18

### 变更（海报扩成 6 种版式模板）

- 按「构图研究」系列的 12 种版面语言，挑 6 种做成海报模板，内容页里一次排开展示：
  1. **上下构图**：上方大幅占位图，底部超大品牌字；
  2. **左右构图**：左侧竖幅占位图，右栏右对齐品牌字 + 说明；
  3. **对称构图**：上下两块等幅占位图，中间夹品牌字与标语；
  4. **对角构图**：右上与左下两块占位图对角排布，品牌字压右下；
  5. **四角构图**：四角小字元信息，中心占位图叠品牌字；
  6. **留白构图**：大面积留白，左下小占位图 + 贴底品牌字。
- 占位图统一用「强调色浅底 + 对角线交叉」的画法（对应参考里的叉号图块），全部取自该风格的 accent / ink / canvas；每张 3:4、细边框、底部页码（`01 / 06 · 版式名`）。
- 列表卡片的海报缩略图只显示第一张（上下构图），不再整版缩略。

### 修复

- 卡片缩略图按载体切换比例：网页 16:10、幻灯片 16:9、海报 4:5，此前海报缩略图被裁成 16:9。

## [1.6.0] - 2026-11-18

### 变更（幻灯片扩成 5 页一套）

- 按编辑部年报 / 投资人 deck 的排版语言重做幻灯片预览，从单页封面扩成一套 5 页，详情里自上而下全部展示：
  1. **封面**：顶部页眉（品牌标记 + `design system 2026`）、底部小标签、超大品牌字贴底排布，强调色标注年份。
  2. **主张页**：左栏大号主张文案（常规 + 加粗两段）+ 右侧三块纵向面板——强调色渐变「our mission」、强调色实底「our vision」、ink 实底「our values」（三条要点）。
  3. **目录页**：左栏三组章节（Our world / Our structure / Our impact，点线引导 + 页码），右栏满幅强调色渐变面板与图注。
  4. **数据页**：ink 底，左栏引言 + 页脚统计，右侧 2×4 KPI 卡（色值数 / 字号级数 / 圆角数 / 间距数 / 卡片圆角 / 间距基数 / 展示字号 / 正文字号），每卡「标签 → 大数字 → 细线 → 注脚」。
  5. **速览页**：`The year in brief`，3×2 拼贴块（渐变块 / 强调色块 / ink 块）混排，每块带小字标签。
- 每页都带 16:9 画布、细边框、底部页脚（`品牌 · design system` ｜ `0N / 05 · 页码`），全部由该风格的 token（canvas / ink / accent / 字体 / 圆角 / 间距）驱动，深色模式自动换 `darkCanvas / darkInk`。
- 列表卡片仍只裁首页封面作为缩略图。

## [1.5.0] - 2026-11-18

### 变更（幻灯片重做）

- 按编辑部 / 投资人 deck 的排版语言重写 16:9 幻灯片预览，替换原来的「左侧大标题 + 右侧色块」版式：
  - 画布内收 16px 细框，顶部一行等宽小字元信息（左「分类 / deck」，右「品牌 · 幻灯片」）；
  - 左栏：强调色短横 + 眉标 → 超大品牌字（随各风格 `displaySize` 缩放，最大 128）→ 两列点线规格（强调色 / 间距 / 展示字体 / 正文字号）→「highlights / 要点」三条；
  - 左栏底部一整块强调色实底「specification / 规范」：大标语 + 四行规格表（卡片圆角、按钮圆角、间距基数、展示字体），行间细线；
  - 右栏：`corner system` 工程图——2×2「圆角系统」示意块（数值取自该风格的 radius token，pill 显示 9999px，首个方块用强调色实底），下方 `radius scale` 标注线与 display / body / tracking 注脚；
  - 页脚：品牌中文名 · 眉标 ｜ `01 / 08 · getdesign.md/<slug>`。
- 幻灯片仍跟随浅色 / 深色开关，深色下自动使用 `darkCanvas / darkInk` 一组 token。

## [1.4.0] - 2026-11-18

### 新增

- **自动化测试**（`node --test`，22 个用例）：数据契约（84 条、字段齐全、token 范围、无绝对路径、中文文案唯一、design/brief 文件存在、20 条人工文案已生效）、Host 路由（health / catalog / style / 404 / 穿越 / 4 种 surface 的 prompt / 坏 JSON / 原型链 surface / 未知路由 / `design_md` 工具）、Client 契约（模块加载器格式、slot 注册、无外链资源、字体简写的两个历史坑有回归守卫、容器查询与主题开关覆盖）。
- **GitHub Actions CI**：跑测试 → 重跑 `build-data.mjs` 并用 `check-drift.mjs` 校验 catalog 与语料一致（`generatedAt` 不参与比较）→ `npm pack --dry-run` 校验打包内容。

### 变更

- 84 条中文摘要与定位语**全部改为人工撰写**（此前 20 条），逐条对照各风格 `DESIGN.md` 的画布明暗、强调色作用、字体族、圆角与节奏；`summaryZh` / `positioningZh` 均 84 条唯一。
- 幻灯片与海报重新支持浅色 / 深色切换（三种载体共用同一开关）；海报不再强制反相，改为直接跟随所选色调。

## [1.3.0] - 2026-11-18

### 新增

- 网页预览顶部的 8 个导航项（Colors / Typography / Buttons / Cards / Forms / Spacing / Radius / Elevation）变成**真锚点**：点击平滑滚动到内容页里对应区块；列表卡片里的缩略预览禁用跳转，避免误触。
- 20 个头部风格（Apple、Stripe、Airbnb、Linear、Vercel、Figma、Claude、xAI、Notion、Nike、BMW、BMW M、Binance、Coinbase、Cursor、Framer、Supabase、ElevenLabs、Ferrari、Spotify）换成**人工撰写**的中文摘要与定位语，句子按各自 `DESIGN.md` 的实际特征写（画布明暗、强调色、字体、圆角、节奏），不再是模板句式。

### 变更

- 浅色 / 深色切换的作用范围收敛到**网页形态**：切到幻灯片或海报时工具栏自动隐藏该开关，两种载体固定使用品牌原生极性（深色品牌恒深、浅色品牌的纸张海报做反相）。此前三处共用同一开关，导致海报也会被强制反转。

## [1.2.1] - 2026-11-18

### 修复（整体复查）

- `THIRD-PARTY-NOTICES.md` 现在随 npm 包分发（此前只在仓库里，`files` 未包含，会导致 MIT 声明不跟随副本）。
- 复制提示词时 `navigator.clipboard.writeText()` 在非用户手势环境下会**永久 pending**，按钮静默无响应；改为 1.5s 竞速 + textarea `execCommand` 兜底，失败才算错误。
- 预览页里的 `Open DESIGN.md` / `Dark Preview` 两个按钮此前是纯装饰，点了没反应；现在分别接到「打开 DESIGN.md 弹窗」与「切换浅色 / 深色」，且按钮文案随主题变化。
- 中文定位文案去重：9 条 `positioningZh` 曾经字面重复（同类风格命中同一模板），现在每句都带品牌名与自己的圆角 / 间距数值，84 条全部唯一。
- 文档与实现对齐：README 的「四种预览形态」改为三种 + 内容页浅深切换；`locale/detail.zh.md`、`docs/RELEASE.md` 同步。

## [1.2.0] - 2026-11-18

### 变更（许可与文案）

- 中文文案改为本项目自建：`summaryZh` / `positioningZh` / `styleKeywords` / `tagsZh` / `useCases` / `bestFor` / `avoidFor` / `aiChecklist` / `recommendedPromptZh` 全部由 `build/build-data.mjs` 依据每个风格的 token（底色、强调色、字体类别、字重、圆角、密度、对比）生成，不再读取第三方中文元数据。
- 数据构建不再依赖 `awesome-design-md-cn`；输入只剩 VoltAgent 的 MIT 语料 + `build/zh-lexicon.json`（名称与分类标签）+ `build/extra-metadata.json`。
- 新增 `THIRD-PARTY-NOTICES.md`（VoltAgent MIT 版权声明全文）与 README 的「许可与归属」「免责声明」两节。

## [1.1.0] - 2026-11-17

### 变更（面板改版）

- 预览形态从「网页·亮 / 网页·暗 / 幻灯片 / 海报」收敛为「网页 / 幻灯片 / 海报」，网页的浅色与深色改到内容页内切换；深色品牌（`darkFirst`）不显示浅色开关，改为标注「该品牌本身为深色」。
- 网页预览重写为参考页结构：导航（品牌 + 8 个锚点 + 胶囊）+「Design System Inspired by <品牌>」大标题 + 01 Colors / 02 Typography / 03 Buttons / 04 Cards / 05 Forms / 06 Spacing / 07 Radius / 08 Elevation 八个区块 + 页脚，全部由该风格的 token 渲染；内容页整页直出、不内滚。
- 内容页改为两栏：左栏完整预览，右栏「生成表单 → 适合·避免 → 设计要点 → 配色 → 排版要求 → 形状与间距 → 组件样例」；表单置顶。
- 列表卡片改为全宽自适应网格（3 / 4 / 5 列，窄屏 2 / 1 列），每卡增加关键词行与 3 行中文介绍（按卡片宽度自动对齐行数）。
- 面板外壳换成 Figma 风格的黑白配色：`#000` 主色、8px 小圆角、1px 发丝线、浅灰搜索框；仍走 DSH 主题 token，跟随宿主深浅色。

### 修复

- 预览内的字体改为一律展开成 `font-size` / `line-height` / `font-family` 长写法（`font` 简写不接受 `cqw`，会让整块文字退回 16px 并撑破卡片）。
- 切换形态时预览容器滚回顶部。

## [1.0.0] - 2026-11-17

### 新增

- 左侧栏入口与主面板（`client.js`，slots：`sidebar.panellist` / `main`）：「设计风格库」网格，84 张风格卡片；支持按名称 / 关键词 / 场景 / 标签搜索，按分类筛选（8 个分类 +「全部」），并在网页·亮 / 网页·暗 / 幻灯片 16:9 / 海报 3:4 四种预览形态间切换。预览由该风格自身的 token 现场渲染，不使用截图、iframe 或外部资源。
- 风格详情：设计要点、配色板（点色块复制 hex）、字体层级、圆角与间距、适合 / 避免、AI 检查项、推荐提示词与来源链接。
- 生成表单：选择产出形态（`web` / `webDark` / `slides` / `poster`）、填写需求，可勾选附带完整 `DESIGN.md`；提示词由 Host 组装后送进当前会话，不在插件内直接调用模型。
- Agent 工具 `design_md`：`list`（按关键词或分类检索）与 `get`（读取单个风格的 token 与要点，可选 `withDesign` 返回完整 DESIGN.md）。
- Host HTTP 路由 `/api/design-md/*`：`GET catalog`、`GET style/:slug`、`GET brief/:slug`、`GET design/:slug`、`POST prompt`。
- 插件元信息与详情页：`locale/{zh,en}.json`、`locale/detail.{zh,en}.md`、`icon.svg`、`cordis.patch.yml`。

### 变更

- 首次发布，无可比对的旧版本。

### 修复（发布前评审）

- 国际版：读取宿主 locale 时取 `.active`（此前拿到 snapshot 对象导致面板恒显示中文），并在 locale 切换时重渲染；分类筛选改用 `null` 表示「全部」，避免英文界面下网格为空。
- 详情页 DESIGN.md 弹层补齐可访问性：`role="dialog"`、`aria-modal`、`aria-labelledby`、Escape 关闭、Tab 焦点循环、遮罩层滚动锁、打开时聚焦关闭按钮并在关闭后归位。
- 目录请求在模块内缓存（5 分钟 TTL），切换面板不再重复下载约 500KB 的 catalog；筛不到结果时提供「清除筛选」，不再靠整页刷新重试。
- `design_md list` 分页：新增 `offset` 参数与 `returned` / `truncated` 字段，render 明示「本页显示 N 个，传 offset 继续」，不再静默截断 40/84。
- Host 路由错误语义：请求体过大 → 413（先排空再响应）、JSON 解析失败 → 400、slug 缺失 → 400、风格不存在或数据文件缺失 → 404（通用文案，不回显绝对路径）、其余 → 500（`internal error`，细节只写日志）。
- `/prompt` 校验：`surface` 只接受 `SURFACES` 自有键（`Object.hasOwn`，修掉 `constructor` 原型命中导致交付要求写成 `undefined`）；`includeDesign` 严格判定 `=== true`。
- 视觉细化：圆角按画板尺寸缩放（缩略图不再是胶囊）；每张卡片加入由该风格自身色板派生的媒体块；空 hex 不进提示词色板；`chars` 改按码点计数。
- 交互与排版：焦点可见样式、卡片副标题去重、色板 key 去重、卡片计数显示「筛选数/总数」、空需求不可发送、字号层级按实际比例归一、圆角/间距改为人读的标签表、设计要点默认折叠（展开看全文）。

### 数据

- `data/catalog.json`：84 条风格记录（token、视觉参数、中文元数据），843,632 字节（823.9 KiB）。
- `data/design/<slug>.md`：84 份 DESIGN.md 原文副本；`data/brief/<slug>.md`：84 份风格要点摘要；slug 集合与 catalog 完全一致。
- 语料来自 getdesign.md 开源库（awesome-design-md / awesome-design-md-cn）。10 个主库独有风格的中文元数据在 `build/extra-metadata.json`，视觉推导的手工修正在 `build/overrides.json`——两者是构建输入，不随 npm 包分发。

### 已知边界

- 品牌字体（Sohne、Copernicus、SF Pro 等）不随插件分发，预览回退到系统 sans / serif / mono；风格差异靠字号、字重、字距、层级与密度表达。
- 预览里的文案是示意内容，用于展示排版气质，不代表真实项目文案。
- 生成消耗调用方自己的模型额度；插件对工作区只读，不写文件。
- `build/`（构建脚本、报告、截图、demo）是开发产物，不进入分发包。
- 预览不加载任何网络资源（无字体、图片、CDN），完全由 token 渲染，因此离线可用；代价是品牌专有字体一律走系统回退栈。
