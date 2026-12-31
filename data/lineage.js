// ============================================================
// 启动器晋级赛 · 谱系元数据
// 说明见 README.md。只记录有公开依据的派生关系，不把“风格相似”当作谱系。
// upstream 的第一项是该节点的主上游（用于确定谱系归属与树形排版），其余为附加上游。
// 没有 entry 的节点是库外上游，用来补全已收录启动器的身世。
// compat 是独立的“格式 / 导入兼容”标记，不参与谱系连线。
// ============================================================

const LINEAGE_RELATIONS = {
    fork: { label: "分支", kind: "lineage" },
    rewrite: { label: "重写", kind: "lineage" },
    port: { label: "移植", kind: "lineage" },
    successor: { label: "继任", kind: "lineage" },
    kernel: { label: "核心 / 后端", kind: "component" },
    partial: { label: "局部衍生", kind: "component" },
    revival: { label: "名称续作", kind: "nominal" },
    claimed: { label: "自称 / 待核实", kind: "claimed" },
    reference: { label: "思路 / 设计借鉴", kind: "influence" }
};

const LINEAGE_COMPAT = {
    mmc: {
        label: "兼容 MMC 实例 / 格式",
        description: "可导入 MultiMC 系的实例，或读取 MMC 格式的配置；这是格式与导入层面的兼容，不代表代码从 MMC 系派生，因此不会据此连入 MultiMC 家族。"
    }
};

const LINEAGE_FAMILIES = {
    official: { label: "官方启动器", tone: "official" },
    pcl: { label: "PCL", tone: "pcl" },
    multimc: { label: "MultiMC", tone: "multimc" },
    colormc: { label: "ColorMC", tone: "colormc" },
    xmcl: { label: "XMCL", tone: "xmcl" },
    "modrinth-app": { label: "Modrinth", tone: "modrinth" },
    boardwalk: { label: "Pojav / Boardwalk", tone: "pojav" },
    hmcl: { label: "HMCL", tone: "hmcl" },
    "gdlauncher-legacy": { label: "GDLauncher", tone: "gd" },
    "wonderlab-original": { label: "WonderLab", tone: "wonder" },
    headlessmc: { label: "HeadlessMC", tone: "headless" },
    ftb: { label: "FTB", tone: "ftb" },
    melody: { label: "忘却的旋律", tone: "melody" },
    history: { label: "已停更名作", tone: "history" },
    unlinked: { label: "独立 / 未明", tone: "unlinked" }
};

// 纵向总图的家族排列顺序：所有家族共用同一条“现在在上、历史向下”的时间轴。
// 顺序按关联聚类：正式谱系相邻，兼容/借鉴项目仍留在相关家族旁边；同区不代表代码亲缘。
const LINEAGE_CLUSTERS = [
    {
        id: "all",
        label: "统一纵向总图",
        families: ["official", "pcl", "boardwalk", "hmcl", "modrinth-app", "multimc", "colormc", "xmcl", "gdlauncher-legacy", "wonderlab-original", "headlessmc", "ftb", "melody", "history", "unlinked"]
    }
];

const db_lineage_nodes = [
    // ---------------- PCL ----------------
    {
        id: "pcl-1",
        name: "PCL 1（原始版）",
        family: "pcl",
        legacy: true,
        since: "2017",
        state: "inactive",
        url: "https://github.com/LTCatt/PCL1",
        summary: "Plain Craft Launcher 的初代，作者 LTCatt 的仓库自述是“来自 2017 年的远古黑历史”。初代为 Visual Basic .NET 实现，与后来完全重构的 PCL2 是两代不同东西。作者仓库现已归档并自述“毫无维护”；仓库在 2021/09/26 才上传归档文件，不能当作开发起点或停更日，因此维护终点仍不详。",
        upstream: []
    },
    {
        id: "pcl",
        entry: "PCL",
        label: "PCL 2",
        summary: "完全重构后的第二代，现行主线；下列多数 PCL 系分支由它或 PCL CE 派生。",
        upstream: [
            { id: "pcl-1", relation: "rewrite", evidence: "作者 LTCatt 的 PCL1 仓库（现归档）说明它是 PCL2 的前身、来自 2017 年且已无维护；PCL2 是完全重构的第二代，仓库原名 Hex-Dragon/PCL2。" }
        ]
    },
    {
        id: "pcl-ce",
        entry: "PCL 社区版",
        summary: "基于 PCL 开源代码的社区版，也是多条二次开发分支的直接上游。",
        upstream: [
            { id: "pcl", relation: "fork", evidence: "README：PCL CE 是基于 PCL 开源代码二次开发的社区版本。" }
        ]
    },
    {
        id: "pcl2-nex",
        entry: "PCL2-Nex",
        summary: "基于 PCL CE 的插件扩展修改版。",
        upstream: [
            { id: "pcl-ce", relation: "fork", evidence: "README：基于 PCL CE 与 PCL 开源代码的二次开发版，并将 PCL CE 标为上游仓库。" }
        ]
    },
    {
        id: "pcl-symbio",
        entry: "PCL Symbio Edition",
        summary: "基于 PCL CE，增加基岩版支持与实例隔离。",
        upstream: [
            { id: "pcl-ce", relation: "fork", evidence: "README 把 PCL CE 列为直接上游；代码基线继承自 PCL 2.12.1。" }
        ]
    },
    {
        id: "pcl-shion",
        entry: "PCL 詩音",
        summary: "基于 PCL CE 的第三方修改版，界面迁到 Avalonia。",
        upstream: [
            { id: "pcl-ce", relation: "fork", evidence: "README：基于 PCL CE 的第三方修改版；GitHub 的 fork 关系也直接指向 PCL CE。" }
        ]
    },
    {
        id: "pcl-ne",
        entry: "PCL NE",
        summary: "基于 PCL CE 的二次开发，取消首次启动的正版登录要求。",
        upstream: [
            { id: "pcl-ce", relation: "fork", evidence: "README：基于 PCL 开源代码的 NE 版本；GitHub 的 fork 关系直接指向 PCL CE。" }
        ]
    },
    {
        id: "pcl-n-edition",
        entry: "PCL N Edition",
        summary: "由 MUXUE1230 维护的 PCL CE 衍生分支；当前主线已用 .NET 10 + Avalonia 12 重写，版本号与 PCL / PCL CE 不严格对应。",
        upstream: [
            { id: "pcl-ce", relation: "fork", evidence: "公开 fork 的 GitHub parent 为 Nexa-MC/PCL-N、source 指向 PCL-Community/PCL-CE；其 README 说明当前主线基于 .NET 10 + Avalonia 12 重写。原主仓库目前不可访问。" }
        ]
    },
    {
        id: "pcl2-nova",
        entry: "PCL2.Nova",
        maintenance: [{ start: "2025/01/26", end: "2025/09/21" }],
        summary: "基于官方 PCL2 的跨平台完全重构，采用 Go 与 Web 技术。",
        upstream: [
            { id: "pcl", relation: "rewrite", evidence: "README：基于官方版 PCL2 的完全重构，采用 Web 技术和 Go 构建。" }
        ]
    },
    {
        id: "pcl-neo",
        entry: "PCL.Neo",
        summary: "使用 Avalonia 重写的新一代跨平台 PCL，仍在开发。",
        upstream: [
            { id: "pcl", relation: "rewrite", evidence: "README：由 PCL2 项目重构；仓库简介为“一个用 Avalonia 重写的 PCL”。" }
        ]
    },
    {
        id: "pcl-mac",
        entry: "PCL.Mac",
        maintenance: [{ start: "2025/05/17", end: "2025/08/28" }],
        summary: "用 SwiftUI 重构的 macOS 版 PCL，仓库已归档。",
        upstream: [
            { id: "pcl", relation: "rewrite", evidence: "README：使用 SwiftUI 重构的 Plain Craft Launcher，专为 macOS 打造。" }
        ]
    },
    {
        id: "pcl-mac-refactor",
        name: "PCL.Mac.Refactor",
        since: null,
        state: "unknown",
        url: "https://github.com/CylorineStudio/PCL.Mac.Refactor",
        summary: "Cylorine Studio 的 PCL.Mac 重构支线，PCL.Swift 官方说明所指向的直接上游（1.1.1）；原仓库目前已无法访问，起始日期不详。",
        upstream: [
            { id: "pcl-mac", relation: "claimed", evidence: "公开镜像将其描述为“PCL.Mac 的重构版”；原始仓库不可访问，未能取得第一手说明。" }
        ]
    },
    {
        id: "pcl-swift",
        entry: "PCL.Swift",
        summary: "基于 Cylorine Studio 的 PCL.Mac.Refactor 1.1.1 独立维护的 macOS PCL 分支。",
        upstream: [
            { id: "pcl-mac-refactor", relation: "fork", evidence: "README：基于 Cylorine Studio 的 PCL.Mac.Refactor 1.1.1 独立维护，并在其上扩展功能和重做体验。" }
        ]
    },
    {
        id: "pcl-mitc",
        entry: "PCL MITC",
        summary: "基于 PCL 2.13.0.1 的第三方修改版。",
        upstream: [
            { id: "pcl", relation: "fork", evidence: "README：基于 Plain Craft Launcher 2 的 2.13.0.1 版本修改。" }
        ]
    },
    {
        id: "pcl-pro",
        entry: "PCL Pro",
        summary: "宣传称基于 PCL2 源码的个人修改版；没有公开仓库，上游关系仅据宣传，尚未独立核实。",
        upstream: [
            { id: "pcl", relation: "claimed", evidence: "宣传视频称基于龙猫发布的 PCL2 源码修改；没有公开仓库可以核实。" }
        ]
    },
    {
        id: "molaunch",
        entry: "MoLaunch",
        summary: "独立的 Tauri 启动器；早期参考过 PCL2 的启动与崩溃分析实现，相关部分已经重写，因此只记为思路/实现借鉴。",
        upstream: [
            { id: "pcl", relation: "reference", evidence: "README 致谢：早期参考过 PCL2 的启动与崩溃分析实现，相关部分已重写；MoLaunch 为独立第三方创作。" }
        ]
    },
    {
        id: "starcloud",
        entry: "StarCloud",
        summary: "独立的跨平台启动器；在启动语义与交互设计上参考过 PCL、HMCL、FCL、ZL2，但没有内嵌它们的源码。",
        upstream: [
            { id: "pcl", relation: "reference", evidence: "README：PCL / HMCL / FCL / ZL2 等社区启动器仅作为启动语义与交互设计的参考，本项目不内嵌其源代码。" },
            { id: "hmcl", relation: "reference", evidence: "README：HMCL 仅作为启动语义与交互设计的参考，本项目不内嵌其源代码。" },
            { id: "fcl", relation: "reference", evidence: "README：FCL 仅作为启动语义与交互设计的参考，本项目不内嵌其源代码。" },
            { id: "zl2", relation: "reference", evidence: "README：ZL2（Zalith Launcher 2）仅作为启动语义与交互设计的参考，本项目不内嵌其源代码。" }
        ]
    },

    // ---------------- MultiMC ----------------
    {
        id: "pollymc-original",
        name: "PollyMC（原版）",
        family: "multimc",
        historic: true,
        since: "2022",
        state: "inactive",
        url: "https://web.archive.org/web/20251120012633/https://github.com/fn2006/PollyMC",
        maintenance: [{ start: "2022", end: "2023/11/29" }],
        summary: "fn2006 于 2022 年发起，主打无需微软 / Mojang 账户的离线模式。最初是 PolyMC 的分支，2022 年秋 PolyMC 内部分裂后改以 Prism Launcher 为上游，后续持续合并 Prism 代码。2022/07/17 的早期存档已经存在，当时最新发布为 1.3.2（2022/06/13）；更早版本的日期未能核实，所以起点只写年份。原仓库现已返回 404，存档页可见；可查的最后维护是 2023/11/29 的提交，最后版本 8.0 发布于 2023/11/18，之后没有新版本。2026 年的 PollyMC Continued 沿用名称与离线定位，但代码另起炉灶，并不承接原仓库。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "Wayback 2023/03/19 存档简介已改为“Prism Launcher fork that adds Ely.by support…”；保留下来的 fn2006 提交史显示 2022/10/24 合并了 Prism release-5.x，之后持续同步 Prism。最终废弃的 8.0 也同步自 Prism 8.0，因此主上游记为 Prism。" },
            { id: "polymc", relation: "fork", evidence: "Wayback 2022/07/17 原仓库页：标题与简介为“Simple fork of PolyMC that allows you to use offline mode…”；项目最初以 PolyMC 为上游，是早期来源。" }
        ]
    },
    {
        id: "multimc",
        entry: "MultiMC",
        maintenance: [
            { start: "2013/09/08", end: "2023/02/03" },
            { start: "2026/11/15", end: null }
        ],
        summary: "MMC 系源头；PolyMC、UltimMC 等分支直接或间接分叉自此。",
        upstream: []
    },
    {
        id: "ultimmc",
        entry: "UltimMC",
        maintenance: [{ start: "2020/05/08", end: "2024/12/13" }],
        summary: "直接分叉 MultiMC，以离线账户为主要卖点；维护已停滞。",
        upstream: [
            { id: "multimc", relation: "fork", evidence: "README 明确为 MultiMC 的 fork；GitHub fork 关系一致。" }
        ]
    },
    {
        id: "polymc",
        entry: "PolyMC",
        summary: "从 MultiMC 分出的社区分支，后来内部再分裂出 Prism Launcher。",
        upstream: [
            { id: "multimc", relation: "fork", evidence: "PolyMC / Prism 官方 FAQ：PolyMC 于 2021 年底从 MultiMC 分叉。" }
        ]
    },
    {
        id: "prism",
        entry: "Prism Launcher",
        summary: "从 PolyMC 分叉的主流多实例启动器，也是 Fjord、Freesm、Luna Launcher、PollyMC Continued 等项目的上游。",
        upstream: [
            { id: "polymc", relation: "fork", evidence: "Prism 官方 FAQ：Prism Launcher 于 2022/10/17 从 PolyMC 分叉。" }
        ]
    },
    {
        id: "fjord",
        entry: "Fjord Launcher",
        summary: "为替代认证服务器增加支持的 Prism 软分支。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "README：Fjord Launcher 是 Prism Launcher 的 soft fork。" }
        ]
    },
    {
        id: "freesm",
        entry: "Freesm Launcher",
        summary: "主打无需微软账户的离线模式与自定义认证的 Prism 分支。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "README：A Prism Launcher fork；GitHub 仓库未保留 fork 标记。" }
        ]
    },
    {
        id: "luna",
        entry: "Luna Launcher",
        summary: "以 LunaAPI 与自定义 UI 为核心的 Prism 独立分支。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "README：Prism Launcher 的独立 fork；GitHub fork parent 指向 Prism Launcher。" }
        ]
    },
    {
        id: "pollymc-continued",
        entry: "PollyMC Continued",
        summary: "PollyMC 的社区续作，但代码基于 Prism Launcher 重新发起。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "README：项目基于 Prism Launcher 重新发起，并非承接 fn2006 的原仓库。" },
            { id: "pollymc-original", relation: "revival", evidence: "README 称其为 PollyMC 的续作；这是名称与定位的延续，代码并非来自原版。" }
        ]
    },
    {
        id: "prismlauncher-cracked",
        entry: "PrismLauncher-Cracked",
        summary: "解除离线账户必须先绑定微软账户限制的 Prism 分支。",
        upstream: [
            { id: "prism", relation: "fork", evidence: "README：Fork of Prism Launcher，与官方项目无关。" }
        ]
    },

    // ---------------- Boardwalk / PojavLauncher 与移动端 ----------------
    {
        id: "boardwalk",
        name: "Boardwalk",
        since: "2014/10/13",
        state: "inactive",
        maintenance: [{ start: "2014/10/13", end: "2020/02/02" }],
        url: "https://github.com/zhuowei/Boardwalk",
        summary: "zhuowei 的 Android 端 Minecraft Java 启动器，PojavLauncher 的前身；现不再积极开发。",
        upstream: []
    },
    {
        id: "pojav",
        entry: "PojavLauncher",
        maintenance: [{ start: "2020/03/11", end: "2025/09/23" }],
        summary: "从 Boardwalk 发展而来的移动端启动器；多个 Android / iOS 分支的上游。",
        upstream: [
            { id: "boardwalk", relation: "fork", evidence: "README：PojavLauncher 基于 Boardwalk，从 Boardwalk 的延续而来。" }
        ]
    },
    {
        id: "pojav-ios",
        name: "PojavLauncher iOS",
        since: "2020/12/28",
        state: "archived",
        maintenance: [{ start: "2020/12/28", end: "2025/09/23" }],
        url: "https://github.com/PojavLauncherTeam/PojavLauncher_iOS",
        summary: "PojavLauncher 团队的 iOS 仓库，现已归档；Amethyst（iOS）直接分叉自它。",
        upstream: [
            { id: "pojav", relation: "port", evidence: "PojavLauncher README 将 PojavLauncher_iOS 列为 iOS / iPadOS 的对应实现。" }
        ]
    },
    {
        id: "amethyst-ios",
        entry: "Amethyst (iOS)",
        maintenance: [{ start: "2025/05/16", end: null }],
        summary: "从 PojavLauncher iOS 分叉并接续的 iOS / iPadOS 启动器。",
        upstream: [
            { id: "pojav-ios", relation: "fork", evidence: "GitHub fork parent 为 PojavLauncher_iOS；后者仓库说明由 Amethyst-iOS 接替。" }
        ]
    },
    {
        id: "amethyst-android",
        name: "Amethyst-Android",
        since: "2025/05/16",
        state: "active",
        url: "https://github.com/AngelAuraMC/Amethyst-Android",
        summary: "PojavLauncher 的官方 Android 继任分支，由 AngelAuraMC 维护；现也被 Fold Craft Launcher 用作后端。",
        upstream: [
            { id: "pojav", relation: "successor", evidence: "PojavLauncher README 指定 Amethyst-Android 为继任者；GitHub fork parent 指向 PojavLauncher。" }
        ]
    },
    {
        id: "zalith1",
        entry: "Zalith Launcher",
        maintenance: [{ start: "2023/09/22", end: "2026/04/11" }],
        summary: "基于 PojavLauncher 的社区重制版，已归档。",
        upstream: [
            { id: "pojav", relation: "fork", evidence: "README：Zalith Launcher 是基于 PojavLauncher 的社区重制版。" }
        ]
    },
    {
        id: "zl2",
        entry: "Zalith Launcher 2",
        summary: "采用 PojavLauncher 启动核心、Jetpack Compose 全新设计的独立项目；并非 Zalith Launcher 1 的代码延续。",
        upstream: [
            { id: "pojav", relation: "kernel", evidence: "README：使用 PojavLauncher 作为启动核心；并明确声明它与 ZalithLauncher 属于两个完全不同的项目。" }
        ]
    },
    {
        id: "zalith-pcl",
        entry: "Zalith PCL",
        summary: "基于 Zalith Launcher 2 的非官方修改版，界面按 PCL2 重新实现。",
        upstream: [
            { id: "zl2", relation: "fork", evidence: "README：启动核心基于 Zalith Launcher 2（对应上游 2.8.1）与 PojavLauncher；属于 ZL2 的非官方修改版。" }
        ]
    },
    {
        id: "qookix-android",
        entry: "QookiX Launcher Android",
        summary: "QookiX 的 Android 实现；游戏内执行层局部改造自 PojavLauncher。",
        upstream: [
            { id: "pojav", relation: "partial", evidence: "README：游戏内执行层基于 PojavLauncher 改造为独立动态库 libpojavexec.so。" }
        ]
    },

    // ---------------- HMCL ----------------
    {
        id: "winharbor",
        name: "WinHarbor（界面代码）",
        family: "hmcl",
        since: null,
        state: "unknown",
        url: null,
        summary: "MC Harbor 所称的 SwiftUI / AppKit 原生界面代码来源；没有可公开核验的仓库，起始时间与发布形态不详。",
        upstream: []
    },
    {
        id: "hmcl",
        entry: "HMCL",
        summary: "Hello Minecraft! Launcher，独立起源；早期 2.x 到现行 3.x 一直在同一仓库连续演进（v3.0 起迁移到 JavaFX），并非另起炉灶的重写。HMCL-PE、FCL、MC Harbor 等项目的上游。",
        upstream: []
    },
    {
        id: "hmcl-pe",
        entry: "HMCL-PE",
        maintenance: [{ start: "2022/08/18", end: "2025/08/07" }],
        summary: "尝试把 HMCL 还原到 Android 的移植项目，仓库已归档。",
        upstream: [
            { id: "hmcl", relation: "port", evidence: "README：尝试在 Android 设备上还原 HMCL；致谢同时列出 HMCL 与 PojavLauncher 相关项目。" }
        ]
    },
    {
        id: "fcl",
        entry: "Fold Craft Launcher",
        summary: "使用 HMCL 核心功能与 PojavLauncher 后端路线的 Android 启动器。",
        upstream: [
            { id: "hmcl", relation: "kernel", evidence: "当前 README：核心功能来自 HMCL，fclcore 移植自 org.jackhuang.hmcl。" },
            { id: "pojav", relation: "kernel", evidence: "README：后端现使用 Amethyst-Android，它是 PojavLauncher 的 Android fork 与继任项目。" }
        ]
    },
    {
        id: "mc-harbor",
        entry: "MC Harbor",
        summary: "以 HMCL 为内核、WinHarbor 为原生界面代码来源的 macOS 启动器。",
        upstream: [
            { id: "hmcl", relation: "kernel", evidence: "README：基于 HMCL 3.16.4 稳定内核，无窗口桥接其认证、下载与启动等能力。" },
            { id: "winharbor", relation: "partial", evidence: "README：采用真实 WinHarbor 的 SwiftUI / AppKit 原生界面代码进行适配。" }
        ]
    },
    {
        id: "md3l",
        entry: "MD3L",
        summary: "独立启动器；官方致谢中说明有很多实现思路参考了 HMCL，但不是 HMCL 的代码分支。",
        upstream: [
            { id: "hmcl", relation: "reference", evidence: "README 致谢：HMCL — 很多实现思路的参考。" }
        ]
    },
    {
        id: "macos-launcher",
        entry: "MaCos Launcher",
        summary: "独立的 Electron 启动器；README 称架构实现参考了 HMCL 与 PCL2，但项目并非二者的代码分支。",
        upstream: [
            { id: "hmcl", relation: "reference", evidence: "README：一个功能完整的 Minecraft Java 版启动器，参考 HMCL 与 PCL2 的架构实现。" },
            { id: "pcl", relation: "reference", evidence: "README：架构实现同时参考了 PCL2。" }
        ]
    },
    {
        id: "swift-craft",
        entry: "Swift Craft Launcher",
        summary: "独立的 macOS 原生启动器；README 称架构实现参考了 HMCL 与 PCL2，并支持从两者迁移实例数据。",
        upstream: [
            { id: "hmcl", relation: "reference", evidence: "README：架构实现参考了 HMCL 与 PCL2。" },
            { id: "pcl", relation: "reference", evidence: "README：架构实现参考了 HMCL 与 PCL2。" }
        ]
    },

    // ---------------- Modrinth / Axolotl ----------------
    {
        id: "modrinth-app",
        entry: "Modrinth App",
        summary: "Modrinth 官方启动器，独立起源；Axolotl Launcher 的上游。",
        upstream: []
    },
    {
        id: "axolotl",
        entry: "Axolotl Launcher",
        summary: "基于 Modrinth App 构建、移除商业化模块的衍生启动器。",
        upstream: [
            { id: "modrinth-app", relation: "fork", evidence: "README：本项目基于 Modrinth App 构建，移除了不适用于本项目的商业化模块。" }
        ]
    },
    {
        id: "qookix",
        entry: "QookiX Launcher",
        summary: "独立桌面启动器；部分组件参考或衍生自 Axolotl Launcher。",
        upstream: [
            { id: "axolotl", relation: "partial", evidence: "README 致谢：安装器 UI、中文词库解析器与投影工坊等部分实现参考或衍生自 Axolotl Launcher。" }
        ]
    },

    // ---------------- ColorMC / M²L ----------------
    {
        id: "color-mc",
        entry: "ColorMC",
        family: "colormc",
        maintenance: [{ start: "2022/10/26", end: "2026/12/05" }],
        summary: "Coloryr 的独立 C# 启动器，已停止开发并由 M²L 接续。它能导入 MMC 实例、读取 MMC 格式 JSON，但不是 MultiMC 的代码下游；兼容关系单独标记。",
        compat: ["mmc"],
        upstream: []
    },
    {
        id: "m2l",
        entry: "M²L",
        summary: "ColorMC 的迭代产品（ModernMinecraftLauncher），并非 MMC 系分支；支持导入 MMC、HMCL、ColorMC 等实例，因此带有 MMC 格式兼容标记。",
        compat: ["mmc"],
        upstream: [
            { id: "color-mc", relation: "rewrite", evidence: "README：M²L 是 ColorMC 的迭代产品，界面已完全重写，但实例、模组、下载、账户和联机等都保留并进行了迭代。" }
        ]
    },

    // ---------------- 独立但带格式兼容标记 ----------------
    {
        id: "xmcl",
        entry: "X Minecraft Launcher",
        family: "xmcl",
        summary: "独立开发的 Electron 启动器；0.62.0 起支持导入 Prism Launcher / MultiMC 实例，属于 MMC 格式兼容，不是 MMC 系谱系成员。",
        compat: ["mmc"],
        upstream: []
    },

    // ---------------- 其他库外上游 ----------------
    {
        id: "gdlauncher-legacy",
        name: "GDLauncher（旧版）",
        since: "2016/03/27",
        state: "archived",
        maintenance: [{ start: "2016/03/27", end: "2023/05/31" }],
        url: "https://github.com/gorilla-devs/GDLauncher",
        summary: "原版 GDLauncher（JavaScript），仓库已归档。官方说明 Carbon 是从零重写的新版，后来取代旧版。",
        upstream: []
    },
    {
        id: "gdlauncher",
        entry: "GDLauncher",
        summary: "新一代 GDLauncher（Carbon），使用 Rust 与 SolidJS 从头重写。",
        upstream: [
            { id: "gdlauncher-legacy", relation: "rewrite", evidence: "README 与官方博客：Carbon 是从零重写的新版本，旧版已归档并停止维护。" }
        ]
    },
    {
        id: "wonderlab-original",
        name: "WonderLab（原始仓库）",
        since: null,
        state: "inactive",
        url: "https://github.com/bao-cn/WonderLab",
        summary: "Blessing-Studio/WonderLab 的 GitHub 父仓库；公开内容很少。GitHub 显示的创建日期晚于派生仓库，不能作为可靠起始日期。",
        upstream: []
    },
    {
        id: "wonderlab",
        entry: "WonderLab",
        maintenance: [{ start: "2023/01/18", end: "2023/04/04" }],
        summary: "Blessing Studio 维护的跨平台 .NET 启动器，仓库已归档；GitHub 显示它分叉自 bao-cn 的原始仓库。",
        upstream: [
            { id: "wonderlab-original", relation: "fork", evidence: "GitHub 的 fork parent 与 source 均指向 bao-cn/WonderLab。" }
        ]
    },
    {
        id: "headlessmc",
        name: "headlessmc",
        since: "2022/04/11",
        state: "active",
        url: "https://github.com/headlesshq/headlessmc",
        summary: "headlesshq 的无头 Minecraft 管理器与命令行工具；HMWLX 在它外面封装了图形界面。",
        upstream: []
    },
    {
        id: "hmwlx",
        entry: "HMWLX",
        summary: "基于 headlessmc 构建的图形启动器，目前仍在开发。",
        upstream: [
            { id: "headlessmc", relation: "kernel", evidence: "README：HMWLX 基于 headlessmc 构建，在无头管理器外封装了一层图形界面。" }
        ]
    },

    // ---------------- 官方启动器（只作谱系参照，不参与晋级） ----------------
    {
        id: "official-launcher-2010",
        name: "Minecraft Launcher（2010 下载版）",
        family: "official",
        official: true,
        historic: true,
        since: "2010/06/29",
        state: "inactive",
        url: "https://minecraft.wiki/w/Minecraft_Launcher",
        maintenance: [{ start: "2010/06/29", end: "2011/02/21" }],
        summary: "Mojang 最早的官方可下载启动器：2010/06/29（Infdev 20100629）以可下载 applet 形式发布，负责登录、下载与更新客户端。它早于 2013 年的 Java 重写，不是第三方启动器的代码上游。Minecraft Wiki 的启动器条目信息框记作 6 月 30 日，版本历史与 Infdev 版本记作 6 月 29 日，此处采用版本实际发布日期。",
        upstream: []
    },
    {
        id: "official-launcher-2011",
        name: "Minecraft Launcher（2011 改进版）",
        family: "official",
        official: true,
        historic: true,
        since: "2011/02/21",
        state: "inactive",
        url: "https://minecraft.wiki/w/Minecraft_Launcher",
        maintenance: [{ start: "2011/02/21", end: "2013/04/18" }],
        summary: "Mojang 于 2011/02/21 发布的改进版官方启动器：自动登录、只更新变化的文件、HTTPS 登录、新界面与日志。Minecraft Wiki 将 2010 年的下载版与这次发布列为启动器早期演进；它不是 2013 年重写后的版本线。",
        upstream: [
            { id: "official-launcher-2010", relation: "successor", evidence: "Minecraft Wiki《Minecraft Launcher》历史：2010/06/29 首次发布可下载启动器，2011/02/21 发布改进的新启动器。" }
        ]
    },
    {
        id: "official-launcher-legacy",
        name: "Minecraft Launcher Legacy（0.x–1.6.x）",
        family: "official",
        official: true,
        historic: true,
        since: "2013/04/18",
        state: "archived",
        url: "https://minecraft.wiki/w/Launcher_version_history",
        maintenance: [{ start: "2013/04/18", end: "2019/09/12" }],
        summary: "2013 年重新设计的新启动器，后来被玩家称为 Legacy：首个 0.1 于 2013/04/18 公开（当时仍在开发，1.0 到 2013/06/25–26 才发布）；最后版本 1.6.93 发布于 2019/09/12，官方支持于 2022/03/10 终止。它不是第三方启动器的代码上游，也不是官方启动器历史的最早起点。",
        upstream: [
            { id: "official-launcher-2011", relation: "successor", evidence: "Minecraft Wiki：2013/04/18 发布新启动器（13w16a 配套），旧启动器被取代；新版在 0.x 预览后于 2013/06/25–26 发布 1.0。" }
        ]
    },
    {
        id: "official-launcher-2",
        name: "Minecraft Launcher 2.x（C++）",
        family: "official",
        official: true,
        historic: true,
        since: "2016/10/26",
        state: "archived",
        url: "https://minecraft.wiki/w/Launcher_version_history",
        maintenance: [{ start: "2016/10/26", end: "2024/08/23" }],
        summary: "官方第二代 C++ 启动器，2016/10/26 首次发布，后来同时承担 Java 版与 Dungeons 的统一入口。2.29.15（2024/08/23）之后由 3.x 接续，旧分支停止更新。",
        upstream: [
            { id: "official-launcher-legacy", relation: "successor", evidence: "Minecraft Wiki 启动器版本史：旧版 1.x 之后，官方在 2016/10/26 推出第二代 C++ 启动器。" }
        ]
    },
    {
        id: "official-launcher-3",
        name: "Minecraft Launcher 3.x（现行）",
        family: "official",
        official: true,
        since: "2024/09/09",
        state: "active",
        url: "https://www.minecraft.net/download",
        summary: "当前官方启动器主线（Microsoft Store / 官网渠道）。Minecraft Wiki 记载第三代于 2024/09/09 发布并持续更新；与旧版 Legacy 不是同一代实现。",
        maintenance: [{ start: "2024/09/09", end: null }],
        upstream: [
            { id: "official-launcher-2", relation: "successor", evidence: "Minecraft Wiki 启动器版本史：3.x 于 2024/09/09 发布，接续 2.x（最后版本 2.29.15，2024/08/23）。" }
        ]
    },

    // ---------------- FTB：仍在维护的继任者与经典旧版 ----------------
    {
        id: "ftb-launcher-legacy",
        name: "FTB Launcher（旧版）",
        family: "ftb",
        historic: true,
        since: "2012/08/10",
        state: "inactive",
        url: "https://github.com/Slowpoke101/FTBLaunch",
        maintenance: [{ start: "2012/08/10", end: "2021/12/11" }],
        summary: "Feed The Beast 的经典 Java 整合包启动器，Modded 玩家一代人的记忆。FTB 官方已引导用户迁移至 FTB App；旧仓库最后一笔提交在 2021/12/11，内容是 Log4j 安全补丁，而非继续功能开发。",
        upstream: []
    },
    {
        id: "ftb-app",
        name: "FTB App",
        family: "ftb",
        badge: "继任产品",
        since: "2020/04/01",
        state: "active",
        url: "https://feed-the-beast.com/app",
        summary: "FTB 现今的官方整合包启动器（Electron 前端），仓库 2020/04/01 创建并持续活跃；用于取代已经停止支持的旧版 FTB Launcher，但并非旧版 Java 代码的延续。",
        upstream: [
            { id: "ftb-launcher-legacy", relation: "successor", evidence: "FTB 论坛官方人员回复经典旧版已不再支持、应安装 FTB App；FTB-App 仓库简介为面向 FTB / Curse 整合包的新启动器。" }
        ]
    },

    // ---------------- 已停更的独立名作 ----------------
    {
        id: "magic-launcher",
        name: "Magic Launcher",
        family: "history",
        historic: true,
        since: null,
        state: "inactive",
        url: "https://www.minecraftforum.net/forums/mapping-and-modding-java-edition/minecraft-tools/1262884-launcher-magic-launcher-1-3-4-mods-options",
        summary: "Forge 普及之前极具代表性的轻量启动器，用于管理 mods、账户配置与启动参数。作者 sp614x 于 2019/08/05 在 OptiFine Issue #2289 明确表示 MagicLauncher 已不再积极开发。未找到可靠的首发与最终维护日期，因此两项日期保持未知。",
        upstream: []
    },
    {
        id: "old-melody",
        name: "忘却的旋律（老版）",
        family: "melody",
        historic: true,
        since: "2012",
        state: "inactive",
        url: "https://www.bilibili.com/opus/410323544626826543",
        maintenance: [{ start: "2012", end: "2014" }],
        summary: "国内早期影响很广的第三方启动器，作者即“忘却的旋律”，用易语言编写；因末影人图标也被称作“小黑启动器”，英文名 mclauncher。社区史料称最早可追溯至 2012 年、最终版本 5.31，作者约在 2014 年隐退后停止维护；此处只精确到年份。它不是 2026 同名回归版本的原代码。",
        upstream: []
    },
    {
        id: "melody-revival",
        entry: "忘却的旋律启动器",
        summary: "2026 年出现的同名回归版本，仅通过网盘分发 exe，非 2012–2014 老版的代码延续。因沿用旧名与回归定位，只记为“名称续作”。",
        upstream: [
            { id: "old-melody", relation: "revival", evidence: "宣传视频称“忘却的旋律启动器！回来了！”；老版约 2014 年停止维护且无公开源码，回归版没有公开的代码承接证据。" }
        ]
    },
    {
        id: "bmcl",
        name: "BMCL（老版）",
        family: "history",
        historic: true,
        since: "2013/08/06",
        state: "inactive",
        url: "https://github.com/bangbang93/BMCL",
        maintenance: [{ start: "2013/08/06", end: "2022/09/15" }],
        summary: "Bangbang93's Minecraft Launcher，国内早期最知名的启动器之一，BMCLAPI 公益下载镜像也因它而来。官方仓库从 2013 年起持续记录 V2、V3 到 V4，最后版本标签为 v4.11.1；最后一笔公开提交在 2022/09/15，之后没有更新，仓库本身未设为归档。",
        upstream: []
    }
];
