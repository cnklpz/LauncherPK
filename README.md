# 启动器晋级赛

**前情提要：2026 年 10 月 20 日，PCL 发布 [2.99.0.0](https://github.com/Meloong-Git/PCL/releases/tag/2.99.0.0)，"为遵守相关法律法规"不再提供 MC 下载功能。PCL 本体的核心用途基本没了，PCL 社区版、HMCL、Zalith Launcher 2 等启动器在同一天前后陆续跟进或回撤了中国大陆地区的下载限制。本项目记录各 Minecraft 启动器的维护状态和中国大陆下载可用性，方便找一个还能下游戏的启动器。**

本项目的内容收集自各项目的发布说明、PR 与提交记录，不代表参与本项目的任何个人或组织的观点，以各启动器的官方说明为准。

## 页面功能

- **积分榜**：默认按创建时间从早到晚排列，每个启动器标注中国大陆下载是"可下载 / 大陆受限 / 已移除 / 未知"。点表头可改按名称、下载状态排序，点行展开详情和带来源链接的变动记录。
- **筛选**：按分组（PCL 系 / MMC 系 / 桌面端 / 移动端）、下载状态、平台筛选，支持搜索，默认隐藏已归档项目。顶部比分条也可以点。
- **谱系图**：按时间轴展示可证实的启动器源流，包括分叉、重写、核心复用、局部衍生、名称续作与思路借鉴；可按家族筛选，点节点查看维护分段、上游依据与下游分支。横向与纵向使用**同一套绘制方法**：纵向只是横向的转置——横向每一行→纵向独立列，横向时间点（旧左新右）→纵向高度（旧下今上），家族顺序、DFS 行序、直角主干、分段生命线一一对应。因此并行维护的分支各有独立列，随真实日期各自向上生长；每个节点内还显示维护起止（精确到年/月便按该精度，分段如 `2013/09–2023/02 / 2026/11–今`）。所有家族在同一张总图里，独立 / 未明项目也按同一行序排入。详情默认显示在图下方，可切换“悬浮跟随”贴在选中节点旁并随页面或图谱滚动移动。没有公开证据的关系不连线，库外上游也会入图。
- **对阵**：点行尾的 `PK` 选 2–4 个启动器，底栏点"对阵"打开对比表，有差异的行标 `≠`。
- **每项的格式元数据**：展开任一启动器行，可看“实例数据格式”和“整合包格式”两组标签。通用的原版 / MMC / CF / MR 与项目自创 / 平台专有格式分色显示；后者带“自创 / 专有”标记，悬停有说明。查不到公开文档的写“未核实”，README 明说尚未实现的写“未声明 / 未实现”，不拿功能猜测格式。
- **导出大图**：谱系工具栏的“导出大图”菜单可下载当前方向、当前家族筛选的完整画布（不是截屏）。`SVG` 为自包含矢量图：样式内嵌并带当前主题底色，可无损放大；`PNG` 按画布尺寸自动提高分辨率（最高 2×，并受 12000 像素边长与 3600 万像素面积上限约束），保留分支、维护线、终止方块、至今圆点及图例颜色。文件名包含方向、筛选与日期。
- **事件后出现**：创建或首次公开晚于 PCL 2.99.0.0 的启动器会标“新”；按创建时间排序时，积分榜在 2026/10/20 处插入分隔线。
- **大事记**：汇总所有 `downloadLog`，按日期列出下载限制的变化。
- **GitHub 数据**：点"加载 GitHub 星标"会从 GitHub API 实时拉取星标数和最近推送时间，并多出一列可排序（未登录接口每小时限 60 次）。

在线访问：https://cnklpz.github.io/LauncherPK/

纯静态页面，无构建步骤，直接打开 `index.html` 或部署到任意静态托管即可。推送到 `master` 后 GitHub Pages 会自动更新。

## 目录

```
index.html              页面
assets/style.css        样式（自动跟随系统浅色 / 深色）
assets/app.js           渲染、筛选、PK 对比、谱系图
data/launchers.js       启动器与下载状态数据
data/lineage.js         谱系节点、关系与库外上游
scripts/check.mjs       对照 GitHub 核对数据
.github/workflows/      每周一自动运行 check.mjs
```

## 贡献教程

1. [Fork 本仓库](https://github.com/cnklpz/LauncherPK/fork)，并确认已通过 **Sync fork** 同步到最新。
2. 修改 [data/launchers.js](data/launchers.js)。
3. 本地运行 `node scripts/check.mjs`，确认没有"需要核对"的提示。
4. 提交 PR，说明改了什么，并附上来源链接。

补充启动器之间的传承或复用关系时，同时修改 [data/lineage.js](data/lineage.js)，并写清关系类型和公开依据。

**新增数据时，不要忘了每条数据之间的英文逗号。** 页面会自动按 `createdAt` 排序，但为了方便维护，请在各分组内也按时间顺序添加。

### `SITE`：站点配置

| 键 | 类型 | 说明 |
| - | - | - |
| `eventAt` | String | 计时起点，格式 `yyyy/MM/dd HH:mm:ss GMT+0800`。 |
| `eventRef` | String | 事件来源链接。 |
| `repo` | String | 本项目仓库 `owner/name`，留空则页面不显示仓库链接。 |
| `dataUpdatedAt` | String | 数据最后整理日期。 |

### `db_launchers`：晋级赛选手

| 键 | 类型 | 说明 |
| - | - | - |
| `name` | String | 启动器名称。 |
| `group` | String | 分组：<br>`pcl` - PCL 本体及其分支、重写<br>`mmc` - MultiMC 系启动器（MultiMC 及其直接、间接衍生项目，如 PolyMC、Prism Launcher、Luna Launcher、Freesm Launcher、Fjord Launcher 等）<br>`desktop` - 其他桌面端启动器<br>`mobile` - 安卓 / iOS 启动器 |
| `dev` | String | 开发者或团队。 |
| `url` | String | 官网；没有官网填仓库地址，都没有填宣传视频地址。不要填网盘直链。 |
| `repo` | String | GitHub 仓库 `owner/name`，闭源填 `""`。 |
| `state` | String | 维护状态：<br>`active` - 维护中<br>`dev` - 开发中，尚无正式版<br>`archived` - 已归档 / 停止维护<br>`unknown` - 未知 |
| `download` | String | **中国大陆地区**的游戏下载可用性：<br>`ok` - 未发现限制<br>`limited` - 部分或全部禁用（如按地区禁用本体 / 整合包下载）<br>`removed` - 下载功能已从启动器中移除<br>`unknown` - 未确认 |
| `platforms` | Array | 支持平台，可选 `windows` `macos` `linux` `android` `ios`。 |
| `license` | String | 开源协议，如 `GPL-3.0`；闭源填 `闭源`，非标准协议填 `见仓库`。 |
| `lang` | String | 主要开发语言。 |
| `features` | Array | 可选功能标记：<br>`mirror` - 内置国内下载镜像源（如 BMCLAPI）<br>`authlib` - 支持外置登录（authlib-injector） |
| `dataFormats` | Array | **必填**。该启动器读取 / 保存实例或运行数据所用的**上位格式大类**，取 `LAUNCHER_DATA_FORMATS` 的键。`vanilla-compatible`=**原版兼容大类**，覆盖以 `.minecraft/versions/<id>/<id>.json` 为共同骨架的纯 Mojang、HMCL、PCL 等目录；`mmc`=MultiMC/Prism 的 `instance.cfg` / `mmc-pack.json` 实例大类；其余 `pcl` 不再作为大类，而 `xmcl` / `modrinth` / `colormc` / `mml` / `gdlauncher` / `atlauncher` / `baka` / `fcl` / `pojav` / `custom` 等记的是项目自有布局或应用存储，可与 `vanilla-compatible` 同时出现；`unknown`=官方资料不足。 |
| `dataDialects` | Array | `dataFormats` 含 `vanilla-compatible` 时必填。用 `LAUNCHER_VANILLA_DIALECTS` 的键记录方言：`hmcl`=**类原版 HMCL**（`hmclversion.cfg/json`、`.hmcl`、`.hmcl/config/instance-game-settings.json`、HMCL bootstrap）；`pcl`=**PCL 方言**（`PCL/Setup.ini`、`PCL.ini`、版本隔离差异）；`mojang`=无第三方启动器修改痕迹的纯原版基线；`unknown`=确认属于原版兼容大类但资料不足以细分。该数组是 `vanilla-compatible` 的子分类，**不是**与它并列的上位格式。 |
| `mmcDialects` | Array | 可选。`dataFormats` 含 `mmc` 且该启动器**原生使用 MMC 系实例**时，用 `LAUNCHER_MMC_DIALECTS` 的键记录实现方言：`multimc`（MultiMC 原版）、`ultimmc`、`polymc`、`prism`（Prism 主线）、`fjord`、`freesm`、`luna`、`pollymc-continued`、`prism-cracked`。各家共用 `instance.cfg` + `mmc-pack.json`（formatVersion 1）+ `patches/<uid>.json` 的 MMC 基线，但 PackProfile / 组件 / 配置实现并不相同；下游实现不能冒充 Prism 或 MultiMC 原版。仅兼容导入 MMC 的其他存储启动器不填此字段。 |
| `modpackFormats` | Array | **必填**。该启动器可导入 / 导出的整合包规范，取 `LAUNCHER_MODPACK_FORMATS` 的键。`pcl` 是 PCL 的导出入口（含 `modpack.mrpack` 的启动器外包装，或可识别 `versions/<id>/<id>.json` 的普通目录 ZIP，核心清单仍是 MR / 原版兼容目录）；`hmcl` 是 HMCL 自有整合包 ZIP（根 `modpack.json` + `minecraft/pack.json`）；`mmc` 是 MultiMC 系导出的实例 ZIP；`cf` = CurseForge `manifest.json`；`mr` = Modrinth `.mrpack`；另有 `colormc`、`mml`、`atlauncher`、`ftb`、`technic`、`mcbbs`、`mcpint` 等平台 / 社区自有格式；`unknown`=未核实，空数组=文档明确尚未实现。 |
| `formatNote` | String | 可选。格式补充，例如自创格式、只支持导入还是也能导出、基岩版专有 MCPINT 不属于 Java 整合包规范等。 |
| `createdAt` | String | 有 `repo` 时填仓库创建日期 `yyyy/MM/dd`，以 GitHub 显示为准，`check.mjs` 会核对；没有公开仓库时填首次公开日期（如首个宣传视频发布日），页面显示为“首次公开”，并在 `note` 注明。晚于 `SITE.eventAt` 的条目会自动标“新”。 |
| `updatedAt` | String | 本条数据最后更新日期。 |
| `downloadLog` | Array | 下载相关变动，见下文。 |
| `note` | String | 备注。 |
| `reference` | Array | 参考资料，`{ title, url }` 数组，会显示在详情底部。 |

### 官方启动器的时间起点

官方启动器不是从 2013 年才开始。按 Minecraft Wiki 的 [Minecraft Launcher 条目](https://minecraft.wiki/w/Minecraft_Launcher) 与 [启动器版本史](https://minecraft.wiki/w/Launcher_version_history)，谱系现列出：2010/06/29 发布的最早可下载版 → 2011/02/21 改进版 → 2013 年重新设计的 Legacy（首个 0.1 在 2013/04/18 面世，1.0 到 2013/06/25–26 才发布，最后 1.6.93 为 2019/09/12）→ 2016/10/26 的 2.x → 2024/09/09 的 3.x。Wiki 条目信息框把首版记作 6 月 30 日，版本历史与 Infdev 20100629 对应 6 月 29 日；数据采用版本实际发布日期并保留这个口径差异。2013-04-18 是“新启动器开始公开”的日期，不再是整个官方启动器的最早日期，也不冒充 1.0 的发布日期。

### 格式元数据的源码核对：Luna 与 HMCL

“原版”在 Luna 的源码里不是单一第三格式：`InstanceStore` 同时支持 **Prism / MMC 格式实例** 与 **vanilla-compatible 原版兼容目录**。[Luna 的多实例存储设计](https://github.com/AndreaFrederica/LunaLauncher/blob/luna12/docs/INSTANCE-STORES-VANILLA-CONVERSION-SYNC-PLAN.md#L13-L20) 说明 `VanillaCompatibleProvider` 扫描带 `versions/<id>/<id>.json` 的 PCL / HMCL / Mojang 目录；其中 [第 131 行](https://github.com/AndreaFrederica/LunaLauncher/blob/luna12/docs/INSTANCE-STORES-VANILLA-CONVERSION-SYNC-PLAN.md#L131) 明确三者共用 `vanilla-compatible`，来源只是 dialect。HMCL 的识别证据来自 [ExternalInstanceProvenance.cpp 的 makeHmcl()](https://github.com/AndreaFrederica/LunaLauncher/blob/luna12/launcher/ExternalInstanceProvenance.cpp#L98-L113)：`hmclversion.json`、`hmclversion.cfg`、`.hmcl`、`hmcl` 目录、`HMCLMultiMCBootstrap` / `org.jackhuang.hmcl:mmc-bootstrap:`；同文件还注册了 PCL、PCL CE 等识别器。因此 Luna 的 `dataFormats` 现记为 `["mmc","vanilla-compatible"]`，其中 `mmc` 是 Prism 格式存储，`vanilla-compatible` 是上位大类；`dataDialects` 记为 `["hmcl","pcl","mojang"]`，因为同一 Provider 的识别器覆盖这三种方言。不能把大类本身降成 HMCL，也不能把 HMCL 与 vanilla-compatible 并列。Luna 的 [PCL 导入兼容说明](https://github.com/AndreaFrederica/LunaLauncher/blob/luna12/docs/pcl-import-compatibility.md) 还说明 PCL 包只是外层封装或原版目录 ZIP，清单核心是 MR / 原版版本 JSON，因此 `pcl` 也不再被描述成与 MR 并列的独立清单规范。

HMCL 自身当前源码中，[HMCLGameRepositoryLayout](https://github.com/HMCL-dev/HMCL/blob/main/HMCL/src/main/java/org/jackhuang/hmcl/game/HMCLGameRepositoryLayout.java#L11-L21) 继续把游戏版本放在原版兼容目录，把 HMCL 实例元数据写到 `.hmcl/config`、`.hmcl/state`（如 `instance-game-settings.json`），不是 MMC。旧版本常用 `hmclversion.cfg` / `hmclversion.json` 方言标记。因此 HMCL 的 `dataFormats` 记 `["vanilla-compatible"]`，`dataDialects` 记 `["hmcl"]`；它能安装 MMC 整合包不代表实例采用 MMC 存储。整合包方面，[HMCLModpackProvider.readManifest()](https://github.com/HMCL-dev/HMCL/blob/main/HMCL/src/main/java/org/jackhuang/hmcl/game/HMCLModpackProvider.java#L53-L65) 读取 ZIP 根 `modpack.json` 与 `minecraft/pack.json`；[ModpackHelper](https://github.com/HMCL-dev/HMCL/blob/main/HMCL/src/main/java/org/jackhuang/hmcl/game/ModpackHelper.java#L60-L66) 注册 CF、MR、MMC、MCBBS、Server 与 HMCL 自有 Provider。元数据页面把 HMCL 的金色标签标为“原版兼容方言”，PCL 整合包标为“导出封装 / 目录包”。 没有公开细分依据的项目在 `dataDialects` 中记 `unknown`，而不是一律断言为 HMCL 或纯 Mojang。

`downloadLog` 中每条记录：

| 键 | 类型 | 说明 |
| - | - | - |
| `date` | String | 日期 `yyyy/MM/dd`。 |
| `text` | String | 发生了什么，写明版本号或 PR 号。 |
| `ref` | String | 来源链接（发布说明、PR、公告）。**必填。** |

示例：

```js
{
    name: "PCL 社区版",
    group: "pcl",
    dev: "PCL-Community",
    url: "https://ce.pclc.cc",
    repo: "PCL-Community/PCL-CE",
    state: "active",
    download: "limited",
    platforms: ["windows"],
    license: "Apache-2.0",
    lang: "C#",
    features: ["mirror", "authlib"],
    createdAt: "2024/04/14",
    updatedAt: "2026/11/02",
    downloadLog: [
        {
            date: "2026/10/20",
            text: "#3673：中国大陆地区暂时禁用 MC 本体、整合包的下载、安装与补全。",
            ref: "https://github.com/PCL-Community/PCL-CE/pull/3673"
        }
    ],
    note: "由社区开发者维护的 PCL 分支（PCL CE）。",
    reference: []
}
```


#### 方言统计与 MMC 的下层差异

按 `dataDialects` / `mmcDialects` 直接统计（2027-01-01 数据）：

- `vanilla-compatible` 大类共 **52** 条；其中标注含 HMCL 方言 **6** 条：HMCL、M²L、MaCos Launcher、Luna Launcher、MC Harbor、Fold Craft Launcher。它们不是同一关系：HMCL 是原生方言；FCL / MC Harbor 使用 HMCL 核心；M²L、MaCos 是兼容导入；Luna 是识别并管理 external HMCL 方言。其余 36 条只确认属于大类、未细分方言（`unknown`），不能算成 HMCL。
- 标注含 PCL 方言 **12** 条：PCL、PCL 社区版、PCL.Mac、PCL2-Nex、PCL Symbio Edition、PCL.Swift、PCL 詩音、PCL MITC、PCL Pro、PCL NE、Luna Launcher、MaCos Launcher。其中 Luna / MaCos 是兼容识别或迁移，不是原生 PCL 存储。
- `mmc` 出现在 **13** 条的 `dataFormats` 中，但原生 MMC 系实现只有 **9** 条（均填了 `mmcDialects`）：MultiMC → `multimc`；UltimMC → `ultimmc`；PolyMC → `polymc`；Prism Launcher → `prism`；Fjord → `fjord`；Freesm → `freesm`；Luna → `luna`；PollyMC Continued → `pollymc-continued`；PrismLauncher-Cracked → `prism-cracked`。另外 4 条（XMCL、ColorMC、M²L、MaCos）只是兼容导入 / 转换 MMC，本身仍用自有实例布局，不应算作 MMC 方言。
- 九个 MMC 方言不是复制粘贴的同一实现。源码核对显示，它们都保留 `PackProfile` 的 `mmc-pack.json`（`formatVersion` 1）和 `patches/%1.json` 基线，但 [MultiMC](https://github.com/MultiMC/Launcher/blob/develop/launcher/minecraft/PackProfile.cpp)、[PolyMC](https://github.com/PolyMC/PolyMC/blob/develop/launcher/minecraft/PackProfile.cpp)、[Prism](https://github.com/PrismLauncher/PrismLauncher/blob/develop/launcher/minecraft/PackProfile.cpp)、[Fjord](https://github.com/unmojang/FjordLauncher/blob/develop/launcher/minecraft/PackProfile.cpp)、[Freesm](https://github.com/FreesmTeam/FreesmLauncher/blob/develop/launcher/minecraft/PackProfile.cpp)、[PollyMC Continued](https://github.com/PollyMC-Continued/launcher/blob/main/launcher/minecraft/PackProfile.cpp) 等的 PackProfile 源码快照与实现有差异；例如 Prism 主线与 Fjord 已不是同一份源码，Freesm 与 PrismLauncher-Cracked 的 PackProfile 源码相同但仍不同于当前 Prism 主线，UltimMC 的 MultiMC 实现也和原始 MultiMC 不同。这里记录的是实现方言，不声称九者有九套不互通的文件格式；共同基线是 MMC 大类，差异主要在实现版本、组件/配置与运行行为。Luna 的 MMC 侧源自 Prism，但另加 InstanceStore 和 vanilla-compatible，因此单列为 Luna 方言。

### `db_lineage_nodes`：谱系元数据

谱系单独维护在 [data/lineage.js](data/lineage.js)，页面用它在时间轴上绘制 SVG 家族树。这里只记录有公开依据的代码传承或组件复用关系；**名称相近、界面相似或仅有“参考了实现思路”不足以当作谱系**。未在 `db_lineage_nodes` 中填写 `entry` 的启动器会被自动排入“独立 / 未明”色带并继续显示，代表暂未查到可靠上游，不代表它在技术上完全独立。

| 键 | 类型 | 说明 |
| - | - | - |
| `id` | String | 稳定的谱系节点 ID，在同一文件中唯一；关系的 `upstream[].id` 指向它。 |
| `entry` | String | 已收录启动器的 `name`，必须与 `db_launchers` 完全一致。库外上游不填。 |
| `name` | String | 仅库外上游使用；已收录节点直接用启动器名称。 |
| `label` | String | 可选，仅用于谱系图与节点详情中的显示名称；`entry` 仍须填写 `db_launchers` 的原名称。同名换代时用它标明当前世代，例如把 `PCL` 显示为 `PCL 2`。 |
| `summary` | String | 节点的谱系定位简述，显示在节点详情中。 |
| `upstream` | Array | 有向的上游关系，第一项是**主上游**（用于确定家族归属与树形排版），其余为附加上游。根节点填 `[]`。每项为 `{ id, relation, evidence }`：`id` 指向上游节点，`relation` 取 `LINEAGE_RELATIONS` 的键，`evidence` 写公开依据。 |
| `since` | String \| null | 可选的起始日期。可靠到日时写 `yyyy/MM/dd`，只可靠到月份写 `yyyy/MM`，只可靠到年份就写 `yyyy`；缺失的月日仅取月初/年初作定位，界面保留原精度。库外上游、历史名作或拆出的新旧世代节点应尽量填写；已收录节点填写时会覆盖默认的仓库创建日期。日期不可靠时填 `null`，不能当成精确日期。 |
| `maintenance` | Array | 可选的维护期分段，每段 `{ start, end }`，日期同样允许可靠到日/月/年。`start` 省略时首段继承节点维护起点；`end` 为 `null` 表示该段持续至今。用于有停更空窗、恢复维护、已结束或已归档的项目：例如 MultiMC 的 `[2013/09/08, 2023/02/03]` 与 `[2026/11/15, 至今]` 两段之间显示为真实空窗。横向时维护线从节点向右、纵向倒序时向上延伸。未填写时，活跃/开发中项目默认从起点连续维护至今；其余项目未记录终点时不绘制生命线，不猜测日期。 |
| `state` | String | 仅库外上游使用：`active` / `archived` / `inactive` / `unknown`。 |
| `url` | String \| null | 仅库外上游使用：上游项目的官方资料链接，没有可公开核验的仓库时填 `null`。 |
| `legacy` | Boolean | 可选，仅库外上游使用：`true` 表示它是同一产品的早期世代，而不是外部项目；详情徽标显示“早期世代”。 |
| `official` | Boolean | 可选，仅库外节点使用：标记 Mojang 官方启动器，详情徽标显示“官方启动器”或“官方 · 历史名作”；它们只作谱系参照，不进入第三方积分榜。 |
| `historic` | Boolean | 可选，标记已停更的知名老将；外部节点详情显示“已停更名作”。实际停更终点仍以 `maintenance` 为准，日期不详就不填。 |
| `badge` | String | 可选，仅库外节点：自定义徽标，例如 FTB App 的“继任产品”。 |
| `family` | String | 可选，仅用于没有主上游的附带库外节点或带兼容标记的独立节点，将它归入指定色带（如 `unlinked`）；一般已收录节点不要填写。 |
| `compat` | Array | 可选，格式/导入兼容标记，取 `LINEAGE_COMPAT` 的键。它只控制详情里的兼容徽标和说明，**不会产生谱系连线**。 |

`db_lineage_nodes` 中带 `entry` 的节点会自动使用启动器的名称、创建日期与维护状态；不带 `entry` 的节点用来补记库外上游（例如 Boardwalk、headlessmc、GDLauncher 旧版）或早期世代。**同名但另起炉灶重写、差异巨大的世代要拆成两个节点，并用 `rewrite` 相连**：例如初代 `PCL 1（原始版）` → 现行 `PCL 2`。拆出的旧世代仍共享原启动器的家族色带，但不会与新一代混为同一个节点。是否拆分以仓库与发布证据为准：**同一仓库、同一条提交链上的持续演进不要拆**，例如 HMCL 的 `v2.7.7.31` 是 `v3.0.37` 的祖先（中间连续 145 个提交），3.x 主要是一次 JavaFX 界面迁移，所以 HMCL 只保留一个节点。`LINEAGE_RELATIONS` 定义关系名称与线型：

| 键 | 含义 |
| - | - |
| `fork` | 代码分支、基于上游源码二次开发。 |
| `rewrite` | 从头重写，但属于同一产品或明确以前代为上游。 |
| `port` | 平台移植或面向另一平台的对应实现。 |
| `successor` | 官方指定的继任分支。 |
| `kernel` | 将上游作为核心功能或运行后端。 |
| `partial` | 仅复用或改造上游的局部代码/组件。 |
| `revival` | 沿用旧项目名称与定位，但代码另起炉灶，不承接原仓库。 |
| `claimed` | 只有宣称或间接资料，尚未核实，图上以红色点线提示。 |
| `reference` | 官方自述仅参考其实现思路、架构或交互设计，并非代码分叉或复用；图上以灰色点线提示。 |

`reference` 只表示已公开承认的借鉴关系，不计入代码谱系；这类项目仍放在被参考项目所在的家族色带中以便就近查看，但使用灰色点线与正式传承区分。

若节点的主上游关系只是 `reference`（思路/设计借鉴），该节点还会使用**独立的灰蓝色节点底色**，不再使用被参考家族的填充色，避免看成代码后代；它仍排在关联家族色带中，便于就近查看。

### 纵向视图

纵向不是另一套布局算法，而是**把横向正确布局直接转置**：复用 `g.layout(lineageFilter)` 产出的家族顺序与 DFS 行序，把每一行映射成一条独立列（列宽取含日期标签的宽度），把时间轴从旧左新右改为旧下今上（现在在顶）。因此它自然保留横向的主上游直角主干、附加上游曲线、维护期分段生命线、家族色带、节点日期与未知状态：主上游从父节点右下侧横向出行，再分别向上接入较新的子节点列；横线与列序和横向版对应，并行分支不会被挤成先后代。每个节点第二行显示维护起止；活跃节点的生命线从该列顶部向上延伸至今。缺失起点者沿用横向的派生位置（如 PCL1 在 PCL2 更早处、图上标“2017–终点不详”）；仍无日期的独立 / 未明项目列在图底。横向版 `LINEAGE_FAMILIES` 的 `orderedFamilies` 顺序（官方 → PCL → MultiMC → ColorMC → XMCL → Modrinth → Pojav / Boardwalk → HMCL → GDLauncher → WonderLab → HeadlessMC → FTB → 忘却的旋律 → 已停更名作 → 独立 / 未明）原样转成纵向的从左到右列序。相邻和同列都不代表超出连线证据的额外亲缘。 横向与纵向同步渲染维护状态：有维护记录的区间画家族色深线（`.lin-life--maintained`）；只有同一节点存在至少两段维护期时，相邻两段之间的停更空窗才画灰线（`.lin-life--dormant`）。已结束且终点可核实的节点在最后一段终点画小方块终止标记（`.lin-life-end`、`data-end-marker`），线不再向“至今”延伸；状态为 `active` / `dev`、且当前维护段 `end` 为 `null` 的节点在“至今”端画同色圆点（`.lin-life-now`、`data-ongoing-marker`）。横向标记落在相应横坐标上，纵向落在相应纵坐标上。没有可核实维护终点又非活跃的节点不猜造灰线或终止标记。

`LINEAGE_COMPAT` 是独立于谱系的兼容维度。目前 `mmc` 表示“兼容 MMC 实例 / 格式”：可以导入 MultiMC 系实例或读取 `mmc-pack.json` / MMC 格式的自定义配置，但代码并不是从 MultiMC 系派生。ColorMC、M²L、XMCL 使用这个标记，并在版面上紧邻 MultiMC 家族，但不进入 MultiMC 家族，也不会产生指向 MMC 的谱系连线。**格式兼容不等于代码谱系**；只有实际分叉、重写或复用代码的证据才使用代码类 `upstream` 连线。

### `db_launchers_ex`：场外选手

不是第三方启动器、但和下载有关的条目（官方启动器、下载镜像等）。

| 键 | 类型 | 说明 |
| - | - | - |
| `name` | String | 名称。 |
| `url` | String | 链接。 |
| `updatedAt` | String | 最后更新日期。 |
| `note` | String | 备注。 |

## 致谢

本项目的灵感来自 [LYOfficial/BBSPK（新兴我的世界论坛晋级赛）](https://github.com/LYOfficial/BBSPK)。
