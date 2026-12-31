// ============================================================
// 启动器晋级赛 · 数据文件
// 字段说明见 README.md。新增条目时注意条目之间的英文逗号。
// ============================================================

const SITE = {
    // PCL 2.99.0.0 发布日期，计时器从这里开始
    eventAt: "2026/10/20 00:00:00 GMT+0800",
    eventRef: "https://github.com/Meloong-Git/PCL/releases/tag/2.99.0.0",
    // 本项目仓库，格式 owner/name，留空则不显示相关链接
    repo: "cnklpz/LauncherPK",
    dataUpdatedAt: "2027/01/01"
};

// 分组
const GROUPS = {
    pcl: "PCL 系",
    mmc: "MMC 系",
    desktop: "桌面端",
    mobile: "移动端"
};

// 每个启动器的格式元数据：dataFormats = 读取/保存实例与运行数据所用的上位格式大类；dataDialects = vanilla-compatible 大类下的来源方言；modpackFormats = 可导入/导出的整合包规范。
// vanilla-compatible 是包括纯原版、HMCL、PCL 等方言的一整个大类，不能把 hmcl 或 pcl 与它并列当成上层格式。custom=true 表示项目自有方言/布局或专有封装；unknown 表示官方资料不足。
const LAUNCHER_DATA_FORMATS = {
    'vanilla-compatible': { label: "原版兼容", description: "上位大类 vanilla-compatible：以 .minecraft/versions/<id>/<id>.json、原版版本清单、资源索引和游戏目录为共同骨架，可由 Mojang、HMCL、PCL 等加入自己的方言元数据。它不等于纯官方原版，也不等于 MMC。", custom: false },
    mmc: { label: "MMC", description: "MultiMC 系实例格式：instance.cfg、mmc-pack.json、patches/ 与 libraries/。", custom: false },
    xmcl: { label: "XMCL 自创", description: "XMCL 自己的实例和游戏资源布局。", custom: true },
    modrinth: { label: "Modrinth App 自有", description: "Modrinth App（Theseus）自己的 profile / 游戏实例存储。", custom: true },
    atlauncher: { label: "ATLauncher 自创", description: "ATLauncher 自己的实例、安装与配置目录。", custom: true },
    gdlauncher: { label: "GDLauncher 自创", description: "GDLauncher 自己的实例存储。", custom: true },
    baka: { label: "BakaXL 自创", description: "BakaXL 自己的实例与版本隔离布局。", custom: true },
    colormc: { label: "ColorMC 自创", description: "ColorMC 自己的实例布局与配置。", custom: true },
    mml: { label: "M²L 自创", description: "ModernMinecraftLauncher 自己的实例布局。", custom: true },
    fcl: { label: "FCL 移动端自有", description: "Fold Craft Launcher 在 Android 上自己的版本与实例布局。", custom: true },
    pojav: { label: "Pojav 移动端自有", description: "PojavLauncher 在移动端自己的游戏目录与实例布局。", custom: true },
    custom: { label: "应用自有", description: "该启动器自己的版本 / 实例布局、附加配置或应用存储；可与 vanilla-compatible 大类同时出现，具体方言以 dataDialects / formatNote 为准。", custom: true },
    unknown: { label: "未核实", description: "官方公开资料没有说明具体数据格式，暂不猜测。", custom: false }
};
const LAUNCHER_VANILLA_DIALECTS = {
    mojang: { label: "Mojang 原版", description: "没有 HMCL / PCL 等启动器修改痕迹的纯原版基线：标准版本目录、版本 JSON、库与资源索引。", custom: false },
    hmcl: { label: "类原版 HMCL", description: "vanilla-compatible 的 HMCL 方言：沿用 .minecraft/versions/<id>/<id>.json，附加 .hmcl/config/instance-game-settings.json 等版本隔离与实例元数据；旧版本用 hmclversion.cfg / hmclversion.json。它是方言，不是与 vanilla-compatible 并列的另一大类，也不是 MMC。", custom: true, tag: "原版兼容方言" },
    pcl: { label: "PCL 方言", description: "vanilla-compatible 的 PCL 方言：沿用 versions/<id>/<id>.json 与原版兼容目录，在 PCL/Setup.ini、PCL.ini 等文件保存版本隔离与启动设置；它是方言，不是与 vanilla-compatible 并列的另一大类，也不是 MMC。", custom: true, tag: "原版兼容方言" },
    unknown: { label: "未细分方言", description: "已确认属于 vanilla-compatible 大类，但公开资料不足以细分是纯 Mojang 还是 HMCL / PCL 等启动器方言。", custom: false }
};
// MMC 是上位大类，不等于所有实现相同：共同基线是 instance.cfg + mmc-pack.json + patches/<uid>.json；
// 下列是原生 MMC 系实现的代码/维护谱系。基类字段兼容，不代表各家 PackProfile、组件、配置或运行行为逐项相同。
const LAUNCHER_MMC_DIALECTS = {
    multimc: { label: "MultiMC 原版", description: "MultiMC 原始实现：instance.cfg、mmc-pack.json（formatVersion 1）、patches/<uid>.json。是后续分支的基线，但自身不再与新分支同步演进。" },
    ultimmc: { label: "UltimMC（MultiMC 分支）", description: "从 MultiMC 派生，保留 instance.cfg / mmc-pack.json / patches 基线；PackProfile 实现已与 MultiMC 不同，主要改动在离线账户，不能当作 Prism 方言。" },
    polymc: { label: "PolyMC 方言", description: "从 MultiMC 派生的 PolyMC 实现：仍是 formatVersion 1 + patches/<uid>.json，但 InstanceList / PackProfile 已独立演化；早于后来从它分出的 Prism 主线。" },
    prism: { label: "Prism 主线", description: "Prism Launcher 自己的 MMC-compatible 实现：继续读 instance.cfg、mmc-pack.json（formatVersion 1）与 patches/<uid>.json，但有 Prism 自己的组件/配置体系，与 MultiMC 不是同一实现。" },
    fjord: { label: "Fjord（Prism 下游）", description: "从 Prism 派生的软分支，沿用 MMC 存储结构；其 PackProfile 实现相对 Prism 主线已有独立改动，不能视为逐字同一实现。" },
    freesm: { label: "Freesm（Prism 下游）", description: "FreesmTeam 的 Prism 派生实现，沿用 instance.cfg / mmc-pack.json / patches；其 PackProfile 源码与 PrismLauncher-Cracked 相同，但与当前 Prism 主线不同，不能等同当前主线。" },
    luna: { label: "Luna（Prism 下游）", description: "Luna 的 MMC 侧来自 Prism，保留 Prism 格式存储；但新增 InstanceStore、vanilla-compatible 多方言识别/转换，因此整体不再是单一 Prism 方言实现。" },
    'pollymc-continued': { label: "PollyMC Continued（Prism 下游）", description: "基于 Prism 的独立续作，保留 MMC 基线；自有 PackProfile 实现与主线不同，兼容旧 MMC 结构不等于与 Prism 行为完全一致。" },
    'prism-cracked': { label: "PrismLauncher-Cracked（Prism 下游）", description: "Prism 的离线/修改分支，沿用 MMC 类格式；其 PackProfile 源码与 Freesm 相同，但与当前 Prism 主线不同，不是 Prism 主线或 MultiMC 原版。" }
};
const LAUNCHER_MODPACK_FORMATS = {
    pcl: { label: "PCL 整合包", description: "PCL 的导出入口，并非与 MR 并列的第三套清单：可能含 modpack.mrpack 的启动器外包装，或按 versions/<id>/<id>.json 识别的普通目录 ZIP；清单核心仍是 MR / 原版兼容目录。", custom: true, tag: "导出封装 / 目录包" },
    hmcl: { label: "HMCL 整合包", description: "HMCL 自有结构：ZIP 根含 modpack.json，minecraft/pack.json 提供游戏与加载器清单。", custom: true },
    mmc: { label: "MMC 实例包", description: "MultiMC / PolyMC / Prism 系导出的实例 ZIP。", custom: false },
    cf: { label: "CF", description: "CurseForge 的 manifest.json ZIP；与 Modrinth .mrpack 不同规范。", custom: false },
    mr: { label: "MR", description: "Modrinth 的 .mrpack（modrinth.index.json）。", custom: false },
    colormc: { label: "ColorMC 整合包", description: "ColorMC 自创的整合包结构。", custom: true },
    mml: { label: "MML 整合包", description: "ModernMinecraftLauncher（M²L）自创的整合包结构。", custom: true },
    atlauncher: { label: "ATLauncher 整合包", description: "ATLauncher 自己的实例包 / 整合包格式。", custom: true },
    ftb: { label: "FTB", description: "FTB App / 旧 FTB 生态的整合包规范。", custom: true },
    technic: { label: "Technic", description: "Technic 生态的整合包规范。", custom: true },
    mcbbs: { label: "MCBBS", description: "MCBBS 中文社区整合包规范（HMCL 支持，新版 MCBBS 纪念版也沿用）。", custom: true },
    mcpint: { label: "MCPINT", description: "Round Studio v2 基岩版整合包（含 pack.json 的 .mcpint / ZIP）；PCL Symbio 可导入导出，不是 Java 整合包规范。", custom: true },
    unknown: { label: "未核实", description: "官方资料没有声明可导入导出的整合包格式，或条目已停止维护、公开文档不足。", custom: false }
};

// ------------------------------------------------------------
// 晋级赛选手
// ------------------------------------------------------------
const db_launchers = [
    // ---------------- PCL 系 ----------------
    {
        name: "PCL",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "自创 PCL 版本隔离与 PCL 整合包，不是 MMC",
        group: "pcl",
        dev: "龙腾猫跃",
        url: "https://meloong.com/PCL",
        repo: "Meloong-Git/PCL",
        state: "active",
        download: "removed",
        platforms: ["windows"],
        license: "见仓库",
        lang: "VB.NET",
        features: ["mirror", "authlib"],
        createdAt: "2022/07/26",
        updatedAt: "2026/11/02",
        downloadLog: [
            {
                date: "2026/10/20",
                text: "2.99.0.0：为遵守相关法律法规，不再提供 MC 下载功能。",
                ref: "https://github.com/Meloong-Git/PCL/releases/tag/2.99.0.0"
            }
        ],
        note: "Plain Craft Launcher 本体，当前为完全重构的第二代 PCL2；初代 PCL1（原始版）已停止开发，两代在谱系图中拆为两个节点。仓库原为 Hex-Dragon/PCL2，创建日期不代表首个版本发布时间。",
        reference: []
    },
    {
        name: "PCL 社区版",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "沿用 PCL 自创格式",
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
                text: "#3673：中国大陆地区暂时禁用 MC 本体、整合包的下载、安装与补全，已完整安装的游戏仍可启动。Mod 等社区资源下载不受影响。",
                ref: "https://github.com/PCL-Community/PCL-CE/pull/3673"
            }
        ],
        note: "由社区开发者维护的 PCL 分支（PCL CE）。",
        reference: []
    },
    {
        name: "PCL2.Nova",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "Go/Web 全新重写，自有实例布局；公开资料未确认兼容 PCL 旧格式或整合包",
        group: "pcl",
        dev: "PCL-Community",
        url: "https://github.com/PCL-Community/PCL2.Nova.App",
        repo: "PCL-Community/PCL2.Nova.App",
        state: "archived",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "TypeScript",
        features: [],
        createdAt: "2025/01/26",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "跨平台 PCL 重写尝试。仓库已归档。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: []
    },
    {
        name: "PCL.Neo",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "Avalonia 重构，自有实例布局；未见整合包格式说明",
        group: "pcl",
        dev: "PCL-Community",
        url: "https://github.com/PCL-Community/PCL.Neo",
        repo: "PCL-Community/PCL.Neo",
        state: "dev",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "C#",
        features: [],
        createdAt: "2025/01/28",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "用 Avalonia 重写的跨平台 PCL，尚无正式发布版本。代码中未发现地区限制。",
        reference: []
    },
    {
        name: "PCL.Mac",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["unknown"],
        formatNote: "按实例隔离；README 未声明整合包格式",
        group: "pcl",
        dev: "PCL-Community",
        url: "https://github.com/PCL-Community/PCL.Mac",
        repo: "PCL-Community/PCL.Mac",
        state: "archived",
        download: "ok",
        platforms: ["macos"],
        license: "见仓库",
        lang: "Swift",
        features: [],
        createdAt: "2025/05/17",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "使用 SwiftUI 重写、专为 macOS 打造的 PCL。仓库已归档。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: []
    },
    {
        name: "PCL2-Nex",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "基于 PCL CE，沿用 PCL 自创格式",
        group: "pcl",
        dev: "PCL-Nex-Developer",
        url: "https://github.com/PCL-Nex-Developer/PCL2-Nex",
        repo: "PCL-Nex-Developer/PCL2-Nex",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "Apache-2.0",
        lang: "C#",
        features: [],
        createdAt: "2026/01/24",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "基于 PCL CE 与 PCL 开源代码的修改版，支持插件扩展。未发现地区限制代码。",
        reference: [
            {
                title: "B站：PCL Nex | 一款支持插件扩展的MC启动器",
                url: "https://www.bilibili.com/video/BV11ENX6BEkd"
            }
        ]
    },
    {
        name: "PCL N Edition",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "已用 .NET/Avalonia 重写，实例布局按应用自有记录；未见兼容旧 PCL 实例格式的确认",
        group: "pcl",
        dev: "木雪1230",
        url: "https://www.bilibili.com/video/BV1JxJn6yEf2",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: ["windows"],
        license: "未知",
        lang: "未知",
        features: [],
        createdAt: "2026/06/13",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "PCL CE 的衍生分支，首个正式版 v1.0.116 于 2026/06/13 发布。当前主线已基于 .NET 10 + Avalonia 12 重写，版本号与 PCL / PCL CE 不严格对应；原主仓库目前无法访问，GitHub fork 网络仍可追溯至 PCL CE。日期为首个宣传视频发布日。",
        reference: [
            {
                title: "B站：PCL N Edition v1.0.116-release 发布",
                url: "https://www.bilibili.com/video/BV1JxJn6yEf2"
            }
        ]
    },
    {
        name: "PCL Symbio Edition",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr","mcpint"],
        formatNote: "另支持 Round Studio v2 基岩版 MCPINT（.mcpint / pack.json ZIP），不属于 Java 整合包规范",
        group: "pcl",
        dev: "过氧化氢 Hydrogen",
        url: "https://github.com/Hydrogen-Peroxide/PCL-Symbio-Edition",
        repo: "Hydrogen-Peroxide/PCL-Symbio-Edition",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "Apache-2.0",
        lang: "C#",
        features: ["mirror", "authlib"],
        createdAt: "2026/07/30",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "PCL SE。基于 PCL CE，新增基岩版管理、实例隔离，移除联机大厅。未合入 PCL CE 的地区限制代码。",
        reference: [
            {
                title: "B站：同时启动Java版和基岩版，就在PCLSE",
                url: "https://www.bilibili.com/video/BV1TvHw6CEJ6"
            }
        ]
    },
    {
        name: "PCL.Swift",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "PCL2 式版本隔离；可导出整合包，内容源含 Modrinth / CurseForge",
        group: "pcl",
        dev: "LakelightLily-Studio",
        url: "https://github.com/LakelightLily-Studio/PCL.Swift",
        repo: "LakelightLily-Studio/PCL.Swift",
        state: "active",
        download: "ok",
        platforms: ["macos"],
        license: "见仓库",
        lang: "Swift",
        features: [],
        createdAt: "2026/10/11",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "基于 Cylorine Studio 的 PCL.Mac.Refactor 1.1.1 独立维护的 SwiftUI 启动器。原仓库 functy23/PCL.Swift。",
        reference: [
            {
                title: "B站：PCL.Mac 秽土转生！",
                url: "https://www.bilibili.com/video/BV1noJq6tESs"
            }
        ]
    },
    {
        name: "Zalith PCL",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["pcl"],
        formatNote: "Android 自有实例布局；导出按 PCL 匹配规则打包",
        group: "pcl",
        dev: "zuanxu53-hub",
        url: "https://zpcl.craftmc.cn/",
        repo: "zuanxu53-hub/Zalith-PlainCraftLauncher",
        state: "active",
        download: "ok",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Kotlin",
        features: ["mirror"],
        createdAt: "2026/10/17",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "基于 Zalith Launcher 2 二次开发、界面仿 PCL2 的安卓启动器。不含 ZL2 2.7.2 的地区限制，大陆判定仅用于显示国内镜像源选项。",
        reference: [
            {
                title: "B站：pcl手机版！？",
                url: "https://www.bilibili.com/video/BV1oLHw6xEar"
            }
        ]
    },
    {
        name: "PCL 詩音",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "PCL CE 的 C#/Avalonia 重做，沿用 PCL 系列格式",
        group: "pcl",
        dev: "Mar7thLover",
        url: "https://github.com/OrihaWeave/PCL-Shion",
        repo: "OrihaWeave/PCL-Shion",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "Apache-2.0",
        lang: "C#",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/22",
        updatedAt: "2026/11/06",
        downloadLog: [
            {
                date: "2026/10/22",
                text: "5795976：移除从 PCL CE 继承的中国大陆下载/安装限制。",
                ref: "https://github.com/OrihaWeave/PCL-Shion/commit/5795976"
            }
        ],
        note: "PCL Shion，PCL CE 的分支，界面迁移到 Avalonia，支持三平台。",
        reference: [
            {
                title: "B站：PCL詩音-无下载限制的跨平台PCL-CE改版",
                url: "https://www.bilibili.com/video/BV16ZHP6vENu"
            }
        ]
    },
    {
        name: "PCL MITC",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "PCL 2.13 修改版，沿用 PCL 自创格式",
        group: "pcl",
        dev: "balareshe",
        url: "https://pcl.umrca.com/",
        repo: "balareshe/PCL-MITC",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "见仓库",
        lang: "VB.NET",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/25",
        updatedAt: "2026/11/06",
        downloadLog: [],
        note: "基于 PCL 2.13.0.1（PCL 2.99.0.0 之前的版本）的个人修改版，重命名为 PCL MITC，保留原有的游戏下载功能、未做地区限制；自建更新通道与联机中继。使用前需在官网申请授权码（人工审核发放），非官方发布，与原作者无隶属关系。",
        reference: [
            {
                title: "官网：MITC 下载与授权申请",
                url: "https://pcl.umrca.com/"
            },
            {
                title: "源码仓库：balareshe/PCL-MITC",
                url: "https://github.com/balareshe/PCL-MITC"
            },
            {
                title: "上游基线：PCL 2.13.0.1",
                url: "https://github.com/Meloong-Git/PCL/releases/tag/2.13.0.1"
            }
        ]
    },
    {
        name: "PCL Pro",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "宣传为 PCL2 修改版，无公开仓库逐项验证",
        group: "pcl",
        dev: "泡泡_Sweet",
        url: "https://www.bilibili.com/video/BV1yJxq6LEFC",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: ["windows"],
        license: "未知",
        lang: "未知",
        features: [],
        createdAt: "2026/10/30",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "宣传称基于龙猫发布的 PCL2 源码修改。未找到公开仓库，日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：PCL Pro!? 永久免费？",
                url: "https://www.bilibili.com/video/BV1yJxq6LEFC"
            }
        ]
    },
    {
        name: "PCL NE",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["pcl"],
        modpackFormats: ["pcl","cf","mr"],
        formatNote: "PCL CE 二次开发，沿用 PCL 系列格式",
        group: "pcl",
        dev: "Csy88817",
        url: "https://pcl-ne.simpplay.cc.cd",
        repo: "Csy88817/PCL-NE",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "Apache-2.0",
        lang: "C#",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/30",
        updatedAt: "2026/11/02",
        downloadLog: [
            {
                date: "2026/10/30",
                text: "931a1f2：关闭从 PCL CE 继承的地区下载限制（代码保留，开关默认关闭）。",
                ref: "https://github.com/Csy88817/PCL-NE/commit/931a1f2"
            }
        ],
        note: "基于 PCL CE 的二次开发版，另取消了首次启动的正版登录要求。",
        reference: [
            {
                title: "B站：PCL-NE | 一款基于PCL社区版的启动器",
                url: "https://www.bilibili.com/video/BV1sSxk6FEvJ"
            }
        ]
    },

    // ---------------- MMC 系 ----------------
    {
        name: "MultiMC",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc"],
        mmcDialects: ["multimc"],
        group: "mmc",
        dev: "MultiMC",
        url: "https://multimc.org",
        repo: "MultiMC/Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "C++",
        features: [],
        createdAt: "2013/09/08",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "MMC 系的源头，由 peterix（Petr Mrázek）等人主导的开源多实例启动器。2013 年 9 月 GitHub 仓库建立，团队用 Qt 重写了 MultiMC 5，2014/01/05 发布首个官方 MultiMC 5 正式版。2017/01/14 的 0.5.0 开始支持同时运行多个实例；2017/12/31 的 0.6.0 改用元数据服务器与 mmc-pack.json 实例格式，0.6.x 一直维护到 2022 年。2021 年底，部分社区成员因第三方打包、再分发及自编译版本缺少登录 API 密钥等分歧，从 MultiMC 分叉出改采 GPL-3.0 的 PolyMC（MultiMC 自身代码为 Apache-2.0，品牌与 API 密钥不开放）。2022/10/17，PolyMC 内部分裂又产生 Prism Launcher；2025 年 Prism 下游再出现 Luna Launcher。MultiMC 于 2023/02/03 发布 0.7.0 后放弃稳定版概念、只跟随 develop 通道，随后正式发布长期沉寂，被不少社区成员认为停更。直到 2026/11/15，peterix 发布《A new start》，启用自建构建发布系统、新的分级更新器（Latest / Testing / Stable）和完整主题支持，随后继续合入功能与安全更新，项目恢复活跃。",
        reference: [
            {
                title: "官方博客：MultiMC Status Update（2013）",
                url: "https://multimc.org/posts/multimc-status-update.html"
            },
            {
                title: "官方博客：First official MultiMC 5 release!（2014）",
                url: "https://multimc.org/posts/first-official-multimc5-release.html"
            },
            {
                title: "官方博客：0.5.0 - Running multiple instances at the same time!（2017）",
                url: "https://multimc.org/posts/0-5-0-update.html"
            },
            {
                title: "官方博客：0.6.0 Released!（2017）",
                url: "https://multimc.org/posts/0-6-update.html"
            },
            {
                title: "官方博客：0.7.0 - The forever develop release（2023）",
                url: "https://multimc.org/posts/0-7-0-update.html"
            },
            {
                title: "官方博客：A new start（2026）",
                url: "https://multimc.org/posts/a-new-start.html"
            }
        ]
    },
    {
        name: "UltimMC",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc"],
        mmcDialects: ["ultimmc"],
        group: "mmc",
        dev: "UltimMC",
        url: "https://github.com/UltimMC/Launcher",
        repo: "UltimMC/Launcher",
        state: "unknown",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "C++",
        features: [],
        createdAt: "2020/05/08",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "MultiMC 的直接分支，保持接近原版的同时主打离线账户，也支持 Ely.by。最后提交停在 2024/12/13，此后没有更新，实际维护已停滞，但仓库尚未正式归档；未发现针对中国大陆的下载限制。",
        reference: []
    },
    {
        name: "PolyMC",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc"],
        mmcDialects: ["polymc"],
        group: "mmc",
        dev: "PolyMC",
        url: "https://polymc.org",
        repo: "PolyMC/PolyMC",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: [],
        createdAt: "2021/12/17",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "MultiMC 的分支（fork）。2021 年底，部分社区成员因第三方打包、再分发及自编译版本难以登录微软账号等问题，与 MultiMC 官方产生分歧，另立 PolyMC。2022/10/17，PolyMC 当时的负责人 Lenny McLennington 删除行为准则并移除其他维护者；Prism 方将这一系列改动称为带有政治动机的“敌意接管”。反对这些改动的维护者随即另立 Prism Launcher，PolyMC 名称和仓库则由留守团队继续维护。PolyMC 官方将事件称为“团队重组”，表示元数据与更新服务器对用户仍然安全。PolyMC 于 2026/10/03 发布 8.1，此后仍有持续提交；官网提供 Windows、macOS、Linux（含 Steam Deck）下载，未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：PolyMC 8.1",
                url: "https://github.com/PolyMC/PolyMC/releases/tag/8.1"
            },
            {
                title: "PolyMC 官方 FAQ：从 MultiMC 分叉的缘由",
                url: "https://polymc.org/wiki/overview/faq/"
            },
            {
                title: "PolyMC 官方声明：What happened, and the next step.",
                url: "https://polymc.org/news/what-happened/"
            },
            {
                title: "Prism 官方 FAQ：对分叉经过的说明",
                url: "https://prismlauncher.org/wiki/overview/faq/"
            }
        ]
    },
    {
        name: "Prism Launcher",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc","cf","mr"],
        mmcDialects: ["prism"],
        group: "mmc",
        dev: "PrismLauncher",
        url: "https://prismlauncher.org",
        repo: "PrismLauncher/PrismLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: [],
        createdAt: "2022/10/17",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "MultiMC 系多实例启动器，直接上游是 PolyMC，并非直接从 MultiMC 分出。2022/10/17，PolyMC 内部爆发治理冲突：Prism 方称当时的负责人 Lenny McLennington 删除行为准则、移除其他维护者，并作出带有政治动机的改动，属于“敌意接管”。反对这些改动的维护者随即从 PolyMC 分叉并建立 Prism Launcher，沿用原有功能继续独立开发；PolyMC 方则将事件称为“团队重组”，强调元数据与更新服务器对用户安全。Prism 现为海外社区主流选择之一，其下游还有独立分支 Luna Launcher；Luna 虽保留 Prism 实例兼容，但在 LunaAPI 与自定义 UI 方面已大幅改造，并非简单换皮。",
        reference: [
            {
                title: "Prism 官方 FAQ：与 PolyMC 的分歧",
                url: "https://prismlauncher.org/wiki/overview/faq/"
            },
            {
                title: "PolyMC 官方声明：What happened, and the next step.",
                url: "https://polymc.org/news/what-happened/"
            }
        ]
    },
    {
        name: "Fjord Launcher",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc","cf","mr"],
        formatNote: "Prism soft fork，沿用 Prism 的格式读写能力",
        mmcDialects: ["fjord"],
        group: "mmc",
        dev: "unmojang",
        url: "https://github.com/unmojang/FjordLauncher",
        repo: "unmojang/FjordLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: ["authlib"],
        createdAt: "2024/05/03",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "Prism Launcher 的软分支（soft fork），为 Drasl、Ely.by、Blessing Skin 等替代认证服务器增加支持；相关补丁曾尝试合入 Prism 但未达成一致。仍和 Prism 一样要求先绑定微软账户，项目活跃；未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：Fjord Launcher 12.0.0.0",
                url: "https://github.com/unmojang/FjordLauncher/releases/tag/12.0.0.0"
            }
        ]
    },
    {
        name: "Freesm Launcher",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc","cf","mr"],
        mmcDialects: ["freesm"],
        group: "mmc",
        dev: "FreesmTeam",
        url: "https://freesmlauncher.org/",
        repo: "FreesmTeam/FreesmLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: ["authlib"],
        createdAt: "2024/07/10",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "Prism Launcher 的独立分支，主打无需微软账户即可使用的离线模式，并支持 Ely.by、自定义认证服务器与 authlib-injector。项目活跃；PineconeMC 官网归档时推荐用户转向 Freesm Launcher。未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：Freesm Launcher Spruce 3.1.0",
                url: "https://github.com/FreesmTeam/FreesmLauncher/releases/tag/3.1.0"
            }
        ]
    },
    {
        name: "Luna Launcher",
        dataFormats: ["mmc","vanilla-compatible"],
        dataDialects: ["hmcl","pcl","mojang"],
        modpackFormats: ["pcl","mmc","cf","mr"],
        formatNote: "源码已不是只有 Prism 的 MMC：InstanceStore 另有 vanilla-compatible，直接扫描 versions/<id>/<id>.json；ExternalInstanceProvenance 将 hmclversion.json / hmclversion.cfg / .hmcl / hmcl 目录及 HMCL bootstrap 识别为 HMCL 方言（同一 Provider 还可识别 PCL、PCL CE、Mojang）。所以原先的“原版”应记为类原版 HMCL 格式，而不是官方独有格式。PCL 整合包按源码实际先拆外层再走 MR / 原版目录包导入。",
        mmcDialects: ["luna"],
        group: "mmc",
        dev: "AndreaFrederica",
        url: "https://lunalauncher.sirrus.cc/",
        repo: "AndreaFrederica/LunaLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0（整体）；MPL-2.0（Luna 自有组件）",
        lang: "C++ / Rust / Vue",
        features: ["mirror", "authlib"],
        createdAt: "2025/05/26",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "Prism Launcher 的独立分支（fork），不隶属于 Prism 官方，因此也属于 MMC 系。它并非简单换皮：在保留 Prism / MultiMC 实例兼容的基础上，重点转向 LunaAPI 与自定义 UI。LunaAPI 将实例、组件、资源、账号、设置等 200 余项启动器能力统一为带版本号、可自描述的操作目录，可通过 CLI、JSON-RPC / MCP 及网页桥接调用，供替代前端和自动化使用。自定义 UI 支持将任意前端框架的独立静态 Web UI 包放入 webui 目录，由宿主注入 window.luna 桥接；实例也可用 lunaui 目录下的 JS / JSON 编写自定义面板。许可方面，整体源码与打包分发按 GPL-3.0，Luna 自有组件另行以 MPL-2.0 提供。最新发布 v12.0.0-20261229；Windows 安装器与 Linux AppImage/Flatpak 可直接下载，macOS 需源码构建；未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：Luna Launcher v12.0.0-20261229",
                url: "https://github.com/AndreaFrederica/LunaLauncher/releases/tag/v12.0.0-20261229"
            }
        ]
    },
    {
        name: "PollyMC Continued",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc","cf","mr"],
        formatNote: "基于 Prism 的续作，继承格式实现",
        mmcDialects: ["pollymc-continued"],
        group: "mmc",
        dev: "PollyMC-Continued",
        url: "https://pollymc.vercel.app/",
        repo: "PollyMC-Continued/launcher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: ["authlib"],
        createdAt: "2026/03/30",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "PollyMC 的社区续作，代码基于 Prism Launcher 重新发起，并非承接原仓库。主打无需微软登录的离线账户，支持 Authlib-injector、本地皮肤库等；项目活跃，未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：PollyMC Continued v10.3.0",
                url: "https://github.com/PollyMC-Continued/launcher/releases/tag/v10.3.0"
            }
        ]
    },
    {
        name: "PrismLauncher-Cracked",
        dataFormats: ["mmc"],
        modpackFormats: ["mmc","cf","mr"],
        mmcDialects: ["prism-cracked"],
        group: "mmc",
        dev: "Diegiwg",
        url: "https://github.com/Diegiwg/PrismLauncher-Cracked",
        repo: "Diegiwg/PrismLauncher-Cracked",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++",
        features: [],
        createdAt: "2026/04/16",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "Prism Launcher 的分支，核心目标是解除离线账户必须先绑定微软账户的限制。作者声明与 Prism 官方无关，并提醒绕过认证仅供离线游玩，不要用官方账户登录或连接官方服务器。项目活跃；未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：PrismLauncher-Cracked 12.0.0",
                url: "https://github.com/Diegiwg/PrismLauncher-Cracked/releases/tag/12.0.0"
            }
        ]
    },

    // ---------------- 桌面端 ----------------
    {
        name: "ATLauncher",
        dataFormats: ["atlauncher"],
        modpackFormats: ["atlauncher"],
        formatNote: "自创实例与整合包平台，未见其他通用包完整兼容声明",
        group: "desktop",
        dev: "ATLauncher",
        url: "https://atlauncher.com",
        repo: "ATLauncher/ATLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "Java",
        features: [],
        createdAt: "2013/09/02",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "以整合包为核心的启动器。",
        reference: []
    },
    {
        name: "HMCL",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["hmcl"],
        modpackFormats: ["hmcl","mmc","cf","mr","mcbbs"],
        formatNote: "HMCL 实例是 vanilla-compatible 的 HMCL 方言：沿用原版 versions/<id>/<id>.json，HMCLGameRepositoryLayout 将实例级元数据放在 .hmcl/config、.hmcl/state（如 instance-game-settings.json），不是 MMC 存储；旧版本另用 hmclversion.cfg / hmclversion.json。整合包由 HMCLModpackProvider 读取 ZIP 根 modpack.json 与 minecraft/pack.json；ModpackHelper 注册 CF、MR、MMC、MCBBS、Server 与 HMCL 自有 Provider（没有把导入 MMC 包误记为原生 MMC 实例）。",
        group: "desktop",
        dev: "HMCL-dev",
        url: "https://hmcl.huangyuhui.net",
        repo: "HMCL-dev/HMCL",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "Java",
        features: ["mirror", "authlib"],
        createdAt: "2015/06/22",
        updatedAt: "2026/11/02",
        downloadLog: [
            {
                date: "2026/10/20",
                text: "#7017：开发分支在中国大陆地区禁用游戏下载功能。",
                ref: "https://github.com/HMCL-dev/HMCL/pull/7017"
            },
            {
                date: "2026/10/22",
                text: "#7038：移除上述临时措施，团队表示正在考虑最终方案。",
                ref: "https://github.com/HMCL-dev/HMCL/pull/7038"
            }
        ],
        note: "Hello Minecraft! Launcher，跨平台 Java 启动器；2.x 到 3.x 是在同一仓库持续演进的主版本升级（v3.0 起迁移到 JavaFX），并非另起炉灶的重写。上述改动仅在开发分支，正式版 3.16.4（2026/09/17）不受影响。",
        reference: []
    },
    {
        name: "X Minecraft Launcher",
        dataFormats: ["xmcl","mmc","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["cf","mr"],
        formatNote: "自有布局；0.62.0 起兼容 patches/ 与 mmc-pack.json；整合包读写 CF / MR",
        group: "desktop",
        dev: "Voxelum",
        url: "https://xmcl.app",
        repo: "Voxelum/x-minecraft-launcher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "MIT",
        lang: "TypeScript",
        features: ["mirror", "authlib"],
        createdAt: "2017/06/28",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "XMCL，基于 Electron 的跨平台启动器。0.62.0 起支持导入 Prism Launcher / MultiMC 实例（含 patches/ 与 mmc-pack.json）；这是格式与导入兼容，不代表它属于 MMC 代码谱系。",
        reference: [
            {
                title: "XMCL 0.62.0 更新日志：支持导入 Prism / MultiMC 实例",
                url: "https://xmcl.app/zh/changelogs/0.62.0"
            }
        ]
    },
    {
        name: "BakaXL",
        dataFormats: ["baka","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "自创实例布局；公开 README 未说明整合包格式",
        group: "desktop",
        dev: "TT702",
        url: "https://www.bakaxl.com",
        repo: "BakaXL-Launcher/BakaXL",
        state: "active",
        download: "unknown",
        platforms: ["windows", "macos", "linux"],
        license: "闭源",
        lang: "未知",
        features: [],
        createdAt: "2019/12/26",
        updatedAt: "2026/11/06",
        downloadLog: [],
        note: "闭源（非全部开源）。仓库为项目门户，用于议题和预览版发布，创建日期不代表首个版本发布时间（1.X 已于 2015 年停止维护）。3.0（Sloth-3.5.1.0）仅 Windows，只做安全更新；4.0 预览版（Bunny 通道）支持 Windows / macOS / Linux，2026/11/04 仍有构建发布。未找到地区下载限制的公告，2026/10/20 之后仍有用户反馈游戏安装相关问题（如 #915）。",
        reference: [
            {
                title: "BakaXL 4.0 预览版发布页",
                url: "https://github.com/BakaXL-Launcher/BakaXL/releases"
            },
            {
                title: "#915：实例在模组加载器安装阶段提前加入游戏抽屉",
                url: "https://github.com/BakaXL-Launcher/BakaXL/issues/915"
            }
        ]
    },
    {
        name: "LauncherX",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "闭源，公开资料未说明格式",
        group: "desktop",
        dev: "Corona Studio",
        url: "https://corona.studio",
        repo: "Corona-Studio/LXIT",
        state: "active",
        download: "unknown",
        platforms: ["windows", "macos", "linux"],
        license: "闭源",
        lang: "C#",
        features: [],
        createdAt: "2020/11/28",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "闭源。仓库为其议题追踪仓库 LXIT，创建日期不代表首个版本发布时间。",
        reference: [
            {
                title: "B站：来看看最新的 MC 启动器 ｜ LauncherX",
                url: "https://www.bilibili.com/video/BV1Tw5SzKEpi"
            }
        ]
    },
    {
        name: "Modrinth App",
        dataFormats: ["modrinth","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr"],
        formatNote: "Modrinth 自有应用实例格式，原生 .mrpack",
        group: "desktop",
        dev: "Modrinth",
        url: "https://modrinth.com/app",
        repo: "modrinth/code",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "Rust / TypeScript",
        features: [],
        createdAt: "2021/06/20",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "Modrinth 官方启动器。仓库为 Modrinth 全站 monorepo，创建日期早于 App 发布。",
        reference: []
    },
    {
        name: "GDLauncher",
        dataFormats: ["gdlauncher","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["cf","mr"],
        formatNote: "Carbon 自创实例布局；安装 CF/MR 整合包。README 的跨启动器实例导入导出仍标 WIP",
        group: "desktop",
        dev: "gorilla-devs",
        url: "https://gdlauncher.com",
        repo: "gorilla-devs/GDLauncher-Carbon",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "TypeScript / Rust",
        features: [],
        createdAt: "2022/07/05",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "新版 GDLauncher（Carbon）。旧仓库 gorilla-devs/GDLauncher 已归档。",
        reference: []
    },
    {
        name: "ColorMC",
        dataFormats: ["colormc","mmc","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["colormc","cf","mr"],
        formatNote: "自创 ColorMC 实例与 ColorMC 整合包；可导入 MMC/原版，可导出 CF/MR",
        group: "desktop",
        dev: "Coloryr",
        url: "https://github.com/Coloryr/ColorMC",
        repo: "Coloryr/ColorMC",
        state: "archived",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "Apache-2.0",
        lang: "C#",
        features: [],
        createdAt: "2022/10/26",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "Coloryr 开发的 C# 跨平台启动器，已归档并停止开发，由 M²L 接续。支持导入 MMC 实例、读取 MMC 格式的自定义 JSON，但并非 MultiMC 的代码分支，不能算作 MMC 系谱系下游；未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：ColorMC version-40-20260928",
                url: "https://github.com/Coloryr/ColorMC/releases/tag/version-40-20260928"
            }
        ]
    },
    {
        name: "WonderLab",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "未见格式文档",
        group: "desktop",
        dev: "Blessing-Studio",
        url: "https://github.com/Blessing-Studio/WonderLab",
        repo: "Blessing-Studio/WonderLab",
        state: "archived",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "MIT",
        lang: "C#",
        features: [],
        createdAt: "2023/01/18",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "GitHub 上分叉自 bao-cn/WonderLab 的跨平台 .NET 启动器，由 Blessing Studio 维护，仓库已归档。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: [
            {
                title: "B站：向您推荐，下一代跨平台 Minecraft 启动器 | WonderLab",
                url: "https://www.bilibili.com/video/BV1Ss4y147XW"
            }
        ]
    },
    {
        name: "SJMCL",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["cf","mr"],
        formatNote: "可从 CurseForge / Modrinth 下载安装整合包",
        group: "desktop",
        dev: "SJMC",
        url: "https://mc.sjtu.cn/sjmcl",
        repo: "UNIkeEN/SJMCL",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "TypeScript / Rust",
        features: ["mirror", "authlib"],
        createdAt: "2024/11/22",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "上海交通大学 Minecraft 社开发的跨平台启动器，基于 Tauri。1.4.0（2026/10/25）重构了下载系统。",
        reference: [
            {
                title: "B站：SJMC Launcher | 新一代开源跨平台 Minecraft 启动器",
                url: "https://www.bilibili.com/video/BV1gMnJzGEiM"
            }
        ]
    },
    {
        name: "Swift Craft Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["cf","mr"],
        formatNote: "支持导入导出整合包；使用 CurseForge 指纹依赖，内容源含 Modrinth",
        group: "desktop",
        dev: "suhang12332",
        url: "https://web.scl.isiah.top",
        repo: "suhang12332/Swift-Craft-Launcher",
        state: "active",
        download: "ok",
        platforms: ["macos"],
        license: "AGPL-3.0",
        lang: "Swift",
        features: [],
        createdAt: "2025/08/02",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "macOS 原生启动器；架构实现参考过 HMCL 与 PCL2，并支持从其他启动器迁移实例。",
        reference: [
            {
                title: "B站：MacOS原生现代化Minecraft启动器：Swift Craft Launcher",
                url: "https://www.bilibili.com/video/BV1JkegzPEw1"
            }
        ]
    },
    {
        name: "ObsMCLauncher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "迁移 PCL/HMCL，安装整合包；README 未列整合包规范",
        group: "desktop",
        dev: "黑曜石论坛",
        url: "https://omcl.mcobs.cn",
        repo: "mcobs/ObsMCLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C#",
        features: ["mirror", "authlib"],
        createdAt: "2025/10/02",
        updatedAt: "2026/11/09",
        downloadLog: [],
        note: "黑曜石论坛出品，基于 Avalonia 的跨平台启动器。",
        reference: [
            {
                title: "B站：ObsMCLauncher：你的MC启动器",
                url: "https://www.bilibili.com/video/BV1MiKz6CEEZ"
            }
        ]
    },
    {
        name: "M²L",
        dataFormats: ["mml","colormc","mmc","vanilla-compatible"],
        dataDialects: ["hmcl"],
        modpackFormats: ["mml","hmcl","mmc","cf","mr"],
        formatNote: "自创 MML；兼容导入 ColorMC / MMC / HMCL 实例，并支持 MML / HMCL / MMC / CF / MR",
        group: "desktop",
        dev: "Coloryr",
        url: "https://github.com/Coloryr/ModernMinecraftLauncher",
        repo: "Coloryr/ModernMinecraftLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "Apache-2.0",
        lang: "Rust",
        features: ["authlib"],
        createdAt: "2026/04/21",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "ColorMC 的迭代产品（ModernMinecraftLauncher），界面已完全重写，实例、模组、下载、账户与联机功能保留并继续迭代。可导入 MMC、HMCL、ColorMC 等实例；是 ColorMC 的后续项目，不是 MMC 系代码分支。当前为预发布，项目活跃；未发现针对中国大陆的下载限制。",
        reference: [
            {
                title: "GitHub Releases：ModernMinecraftLauncher（M²L）",
                url: "https://github.com/Coloryr/ModernMinecraftLauncher/releases"
            }
        ]
    },
    {
        name: "MD3L",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr"],
        formatNote: "拖拽导入 .mrpack",
        group: "desktop",
        dev: "zhou1844",
        url: "https://md3l.top",
        repo: "zhou1844/MD3L",
        state: "active",
        download: "ok",
        platforms: ["windows", "linux"],
        license: "未声明",
        lang: "Kotlin",
        features: ["mirror"],
        createdAt: "2026/05/06",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "同时支持 Java 版与基岩版，很多实现思路参考过 HMCL。仓库未声明开源协议。",
        reference: [
            {
                title: "B站：MC全新启动器MD3L正式发布",
                url: "https://www.bilibili.com/video/BV18HdABcEHE"
            }
        ]
    },
    {
        name: "BlockHelm Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "安装导入 Modrinth / CurseForge，导出实例为整合包",
        group: "desktop",
        dev: "zqq-699",
        url: "https://github.com/zqq-699/BlockHelm-Launcher",
        repo: "zqq-699/BlockHelm-Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "GPL-3.0",
        lang: "C#",
        features: [],
        createdAt: "2026/06/12",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "BHL，作者称大部分代码由 AI 编写。",
        reference: [
            {
                title: "B站：全新的 MC 启动器 | BlockHelm Launcher",
                url: "https://www.bilibili.com/video/BV1Uwgm6kE9H"
            }
        ]
    },
    {
        name: "Qomicex Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf","mmc","ftb","technic"],
        formatNote: "可导入 CF、MR、FTB、Technic、MMC；导出 CF ZIP 或 MR .mrpack",
        group: "desktop",
        dev: "Qomicex",
        url: "https://www.qomicex.top",
        repo: "Qomicex-Public/Qomicex.Tauri",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "Rust / TypeScript",
        features: [],
        createdAt: "2026/06/26",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "基于 Tauri。按系统时区判定中国大陆时，下载页显示合规提示但不阻止下载；离线账户需先绑定微软账户（项目文档 ADR-117）。",
        reference: [
            {
                title: "B站：2026年最强mc启动器——Qomicex Launcher",
                url: "https://www.bilibili.com/video/BV1ajgq6pEmJ"
            }
        ]
    },
    {
        name: "MoLaunch",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["cf","mr"],
        formatNote: "安装 CurseForge / Modrinth 整合包",
        group: "desktop",
        dev: "MoTeam",
        url: "https://molaunch.moiu.cn",
        repo: "MoTeam-cn/MoLaunch",
        state: "active",
        download: "limited",
        platforms: ["windows", "macos", "linux"],
        license: "见仓库",
        lang: "Rust / TypeScript",
        features: ["authlib"],
        createdAt: "2026/06/26",
        updatedAt: "2027/01/01",
        downloadLog: [
            {
                date: "2026/10/20",
                text: "9e47049：本机与网络出口均在中国大陆时，拒绝下载和安装游戏本体；同日改为读取官网下发的策略清单。",
                ref: "https://github.com/MoTeam-cn/MoLaunch/commit/9e470497a194b08d02fa70ecd303e6b1b4e6af22"
            }
        ],
        note: "基于 Tauri；早期参考过 PCL2 的启动与崩溃分析实现，相关部分已重写，现为独立项目。",
        reference: [
            {
                title: "B站：来看看新的 MC 启动器 | Molaunch",
                url: "https://www.bilibili.com/video/BV1kmn865EoX"
            }
        ]
    },
    {
        name: "Axolotl Launcher",
        dataFormats: ["modrinth","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "基于 Modrinth App，内容同时集成 Modrinth / CurseForge",
        group: "desktop",
        dev: "Axolotl",
        url: "https://axlmc.org",
        repo: "Axolotl-Launcher/Axolotl",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "Rust / TypeScript",
        features: ["mirror", "authlib"],
        createdAt: "2026/07/13",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "基于 Modrinth App 构建并移除商业化模块的桌面启动器。支持 Modrinth / CurseForge 整合包、Yggdrasil 外置登录（含 LittleSkin 预设），中国大陆自动选择柠泽镜像。地区判定只用于离线账户：中国大陆以外需先完成一次正版登录才能用离线账户，不限制下载。",
        reference: [
            {
                title: "B站：Axolotl Launcher，你的最后一款 Minecraft 启动器",
                url: "https://www.bilibili.com/video/BV1WNgn6dEjF"
            }
        ]
    },
    {
        name: "苦力怕启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "仅见宣传资料",
        group: "desktop",
        dev: "苦力怕论坛",
        url: "https://klp-launcher.com/",
        repo: "",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos"],
        license: "未公开源码",
        lang: "Rust",
        features: ["mirror", "authlib"],
        createdAt: "2026/07/29",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "苦力怕论坛开发，公测中（1.3.0-beta.4，2026/11/01）。内置 AI 助手“小怕”，可分析崩溃、检查和安装模组；支持 Modrinth / CurseForge 资源下载、陶瓦联机，下载源按所在地区自动选择。macOS 版仅支持 Apple Silicon，Linux 与安卓版尚未推出。支持外置登录。中国大陆可下载游戏本体（开发方确认）。源码未公开，日期为开发方提供的建库日期。",
        reference: [
            {
                title: "B站：当 MC 启动器有了 AI｜苦力怕启动器",
                url: "https://www.bilibili.com/video/BV1kxnb66E5L"
            }
        ]
    },
    {
        name: "Brix",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "闭源，仅 QQ 群分发",
        group: "desktop",
        dev: "XinkuoaStudio",
        url: "https://www.bilibili.com/video/BV1g1uR6YETE",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: [],
        license: "未知",
        lang: "未知",
        features: [],
        createdAt: "2026/08/10",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "闭源，暂无官网，通过 QQ 群分发。日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：来看看最新的MC启动器 | Brix",
                url: "https://www.bilibili.com/video/BV1g1uR6YETE"
            }
        ]
    },
    {
        name: "Beacon Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "支持下载安装 Modrinth / CurseForge 整合包",
        group: "desktop",
        dev: "fuqicn",
        url: "https://github.com/fuqicn/beacon",
        repo: "fuqicn/beacon",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "C++ / QML",
        features: ["mirror"],
        createdAt: "2026/08/11",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "基于 Qt 6 的启动器。",
        reference: [
            {
                title: "B站：全新的 MC 启动器 | BeaconLauncher",
                url: "https://www.bilibili.com/video/BV1oLHe61EB3"
            }
        ]
    },
    {
        name: "QookiX Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "内置 Modrinth / CurseForge 整合包安装",
        group: "desktop",
        dev: "维墨笙",
        url: "https://www.qookix.cn",
        repo: "QookiX/QookiX-Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "GPL-3.0",
        lang: "Rust",
        features: [],
        createdAt: "2026/08/20",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "基于 Tauri，内置陶瓦联机。原仓库 weimosheng/QookiX-Launcher。",
        reference: [
            {
                title: "B站：全新的MC启动器 | QookiX Launcher",
                url: "https://www.bilibili.com/video/BV1xvbp6UEo5"
            }
        ]
    },
    {
        name: "KAMUCL",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "从 Modrinth / CurseForge 搜索导入资源",
        group: "desktop",
        dev: "卡慕SaMa",
        url: "https://github.com/YUN-SAN3/KAMUCL",
        repo: "YUN-SAN3/KAMUCL",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos"],
        license: "见仓库",
        lang: "TypeScript",
        features: [],
        createdAt: "2026/09/07",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "基于 Electron，提供 Windows x64 与 macOS ARM64 版本。",
        reference: [
            {
                title: "B站：我做了一个MC启动器！KAMUCL",
                url: "https://www.bilibili.com/video/BV11nHZ68EVs"
            }
        ]
    },
    {
        name: "StarCloud",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf","mmc"],
        formatNote: "导入 MR、CF manifest.json、MMC 实例包，并可反向导出",
        group: "desktop",
        dev: "星渺",
        url: "https://starcloudfur.cn",
        repo: "xingmiaobjm/Starcloud-Minecraft-Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "见仓库",
        lang: "C#",
        features: ["authlib"],
        createdAt: "2026/09/12",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "WinUI 3 界面，内置 AI 助手；启动语义与交互设计参考过 PCL、HMCL、FCL、ZL2，但不内嵌其源码。Linux 与安卓版本在单独的仓库中。",
        reference: [
            {
                title: "B站：他来了，下一代Minecraft启动器",
                url: "https://www.bilibili.com/video/BV1QxnN6pEmB"
            }
        ]
    },
    {
        name: "极光启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "仅见宣传资料",
        group: "desktop",
        dev: "我叫乔布森",
        url: "https://auroralauncher.sryze.cc/",
        repo: "",
        state: "active",
        download: "unknown",
        platforms: ["windows"],
        license: "未知",
        lang: "C#",
        features: ["mirror"],
        createdAt: "2026/10/05",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "Aurora Launcher，基于 WinUI 3，v1.3 于 2026/10/03 发布，使用 BMCLAPI 镜像。未找到公开仓库，日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：极光启动器宣传片",
                url: "https://www.bilibili.com/video/BV1rYHx6wEHs"
            }
        ]
    },
    {
        name: "Allay Launcher",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "公开文档不足",
        group: "desktop",
        dev: "AuroraGamesStudio",
        url: "https://allay.cc.cd",
        repo: "AuroraGamesStudio/AllayLauncher",
        state: "active",
        download: "ok",
        platforms: [],
        license: "MIT",
        lang: "Vue",
        features: [],
        createdAt: "2026/10/08",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "备用官网 allaylauncher.pages.dev。",
        reference: [
            {
                title: "B站：Allay Launcher——你的最后一款Minecraft启动器",
                url: "https://www.bilibili.com/video/BV1J9pJ67EgP"
            }
        ]
    },
    {
        name: "Mosslight Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr"],
        formatNote: "导入 .mrpack；另可拖入普通 ZIP，未声明为标准整合包格式",
        group: "desktop",
        dev: "空夏114",
        url: "https://kongxia114.github.io/Mosslight-Launcher/",
        repo: "kongxia114/Mosslight-Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "见仓库",
        lang: "C#",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/11",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "",
        reference: [
            {
                title: "B站：Mosslight Launcher 启动器发布",
                url: "https://www.bilibili.com/video/BV1ytxT6tEEc"
            }
        ]
    },
    {
        name: "忘却的旋律启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "回归版仅网盘 exe，无格式文档",
        group: "desktop",
        dev: "严MC工作室",
        url: "https://www.bilibili.com/video/BV1sQn16oEA9",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: ["windows"],
        license: "闭源",
        lang: "未知",
        features: [],
        createdAt: "2026/10/22",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "老启动器的同名回归版本，仅通过网盘分发 exe，并非 2012–2014 原版的代码延续。日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：忘却的旋律启动器！回来了！",
                url: "https://www.bilibili.com/video/BV1sQn16oEA9"
            }
        ]
    },
    {
        name: "Darkitten Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "支持 MR、CF、本地 ZIP/文件夹导入",
        group: "desktop",
        dev: "FEL_KEEA",
        url: "https://lfelkeea.github.io/darkitten-launcher/",
        repo: "LFELKEEA/darkitten-launcher",
        state: "active",
        download: "ok",
        platforms: [],
        license: "MIT",
        lang: "Python",
        features: [],
        createdAt: "2026/10/23",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "DKL，基于 PySide6，支持插件。",
        reference: [
            {
                title: "B站：DKL启动器",
                url: "https://www.bilibili.com/video/BV1A5xY6AEuC"
            }
        ]
    },
    {
        name: "TheGodBBS Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf","mcbbs"],
        formatNote: "支持导入导出 MR(.mrpack)、CF、MCBBS",
        group: "desktop",
        dev: "MRTangwin8",
        url: "https://github.com/MRTangwin8/TheGodBBSLauncher",
        repo: "MRTangwin8/TheGodBBSLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows", "macos", "linux"],
        license: "MIT",
        lang: "Rust",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/24",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "界面致敬 MCBBS，基于 Tauri，已上架微软商店。",
        reference: [
            {
                title: "B站：我做了一个致敬 MCBBS 的 MC 启动器",
                url: "https://www.bilibili.com/video/BV1EDxL6yEqk"
            }
        ]
    },
    {
        name: "TipCL",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "导入导出 mrpack 与 CurseForge 包",
        group: "desktop",
        dev: "wfwwq",
        url: "https://github.com/wfwwq/TipCL",
        repo: "wfwwq/TipCL",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "MIT",
        lang: "C#",
        features: ["authlib"],
        createdAt: "2026/10/24",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "单文件约 3MB，内置 AI 助手与陶瓦联机。",
        reference: [
            {
                title: "B站：只有 3MB 的 Minecraft 启动器 TipCL",
                url: "https://www.bilibili.com/video/BV1ySHK6UEKE"
            }
        ]
    },
    {
        name: "Eukary Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: [],
        formatNote: "README 将整合包导入标为占位，尚未实现",
        group: "desktop",
        dev: "EukaryDeveloper",
        url: "https://github.com/EukaryDeveloper/Eukary-Launcher",
        repo: "EukaryDeveloper/Eukary-Launcher",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "GPL-3.0",
        lang: "C#",
        features: ["mirror"],
        createdAt: "2026/10/24",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "真核启动器（EKL），WPF，作者称大部分代码由 AI 编写。",
        reference: [
            {
                title: "B站：全新的 MC 启动器（真启动） | Eukary Launcher",
                url: "https://www.bilibili.com/video/BV1FWHM6LEYh"
            }
        ]
    },
    {
        name: "MaCos Launcher",
        dataFormats: ["custom","mmc","baka","vanilla-compatible"],
        dataDialects: ["mojang","hmcl","pcl"],
        modpackFormats: ["mr","cf","mmc"],
        formatNote: "导入官方、HMCL、PCL2、Prism、MultiMC、BakaXL 实例；整合包支持 mrpack、CF ZIP、MMC ZIP",
        group: "desktop",
        dev: "LPJLM",
        url: "https://github.com/LPJLM/MaCos-Launcher-",
        repo: "LPJLM/MaCos-Launcher-",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "MIT",
        lang: "JavaScript",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/24",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "基于 Electron，架构实现参考过 HMCL 与 PCL2；名字中的 MaCos 与 macOS 无关。仓库仅包含发布包与源码压缩包。",
        reference: [
            {
                title: "B站：又一款Minecraft启动器 MaCos Launcher",
                url: "https://www.bilibili.com/video/BV1vMHT6iESY"
            }
        ]
    },
    {
        name: "MC Harbor",
        dataFormats: ["vanilla-compatible"],
        dataDialects: ["hmcl"],
        modpackFormats: ["hmcl","mmc","cf","mr"],
        formatNote: "沿用 HMCL 核心的实例与整合包能力",
        group: "desktop",
        dev: "ADsurfboard",
        url: "https://github.com/ADsurfboard/MC-Harbor",
        repo: "ADsurfboard/MC-Harbor",
        state: "active",
        download: "ok",
        platforms: ["macos"],
        license: "GPL-3.0",
        lang: "Swift",
        features: ["mirror", "authlib"],
        createdAt: "2026/10/25",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "macOS 独占，基于 HMCL 3.16.4 内核与 WinHarbor 原生界面代码适配；Apple Silicon 版 macOS 26+，Intel 兼容版 macOS 12+。内置 BMCLAPI 国内镜像，支持自定义 authlib-injector / Yggdrasil API 外置登录。",
        reference: [
            {
                title: "正式版与芯片版本说明",
                url: "https://github.com/ADsurfboard/MC-Harbor/releases/tag/v1.5.2-intel"
            },
            {
                title: "下载源与外置登录实现",
                url: "https://github.com/ADsurfboard/MC-Harbor/blob/62dcc29618c57f7d3babd2e9626aca745d84a299/backend/net/morben/shenggan/NativeBridge.java"
            },
            {
                title: "B站：MC Harbor｜为MacOS而生的启动器",
                url: "https://www.bilibili.com/video/BV1gTHG6kESi"
            }
        ]
    },
    {
        name: "ZenLauncher",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "无公开仓库/文档",
        group: "desktop",
        dev: "zenlauncher",
        url: "https://www.bilibili.com/video/BV1BenS6REWx",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: ["windows"],
        license: "闭源",
        lang: "未知",
        features: [],
        createdAt: "2026/10/25",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "约 30MB，仅通过网盘分发。日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：ZenLauncher，仅30MBmc启动器！",
                url: "https://www.bilibili.com/video/BV1BenS6REWx"
            }
        ]
    },
    {
        name: "XML Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr"],
        formatNote: "只支持 Modrinth .mrpack 或含 modrinth.index.json 的 ZIP；明确不支持 CF manifest",
        group: "desktop",
        dev: "MelixLab",
        url: "https://github.com/MelixLab/XMLLauncher",
        repo: "MelixLab/XMLLauncher",
        state: "active",
        download: "ok",
        platforms: ["windows"],
        license: "见仓库",
        lang: "C#",
        features: ["mirror"],
        createdAt: "2026/10/27",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "WinUI 3 + Native AOT。",
        reference: [
            {
                title: "B站：你的新一代启动器 | XML Launcher",
                url: "https://www.bilibili.com/video/BV1LTxu6SE6C"
            }
        ]
    },
    {
        name: "HMWLX",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "headlessmc 图形封装；未见整合包格式文档",
        group: "desktop",
        dev: "xiaofanforfabric",
        url: "https://github.com/xiaofanforfabric/HMWLX",
        repo: "xiaofanforfabric/HMWLX",
        state: "dev",
        download: "ok",
        platforms: ["windows", "linux"],
        license: "GPL-3.0",
        lang: "Kotlin",
        features: ["authlib"],
        createdAt: "2026/10/27",
        updatedAt: "2026/11/03",
        downloadLog: [],
        note: "hello my world launcher X，给 headlessmc 套了一层 Compose for Desktop 图形界面，自带运行时。当前 0.1-dev3，作者标注仍在开发中。下载走 Mojang 官方 version_manifest_v2，未发现地区限制，也未内置国内镜像源。进下载页需登录有效微软账号，README 说明这是 Mojang EULA 的要求而非本项目限制。支持微软账号、外置验证（LittleSkin 等 Yggdrasil 服务）与离线账号。GPL-3.0 开源，附自定义用户协议（LEGAL/用户协议.txt）。同时镜像发布到 CNB。",
        reference: [
            {
                title: "GitHub Releases：v0.1-dev3",
                url: "https://github.com/xiaofanforfabric/HMWLX/releases/tag/v0.1-dev3"
            },
            {
                title: "CNB Releases",
                url: "https://cnb.cool/xiaofanforandroid/HMWLX/HMWLX/-/releases"
            }
        ]
    },
    {
        name: "QGL",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "自有实例布局；宣传仅列迁移 PCL / PCL CE 数据",
        group: "desktop",
        dev: "热土工作室",
        url: "https://ql.rtstu.com/qgl",
        repo: "",
        state: "active",
        download: "unknown",
        platforms: [],
        license: "未知",
        lang: "未知",
        features: ["authlib"],
        createdAt: "2026/10/30",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "青龙启动器（QingLong Launcher），热土工作室出品。支持正版、外置、离线、访客四种账户，提供一键装模组、从 PCL / PCL CE 迁移数据，以及为其他启动器补全游戏文件的辅助模式。官网称开源，但链接的仓库 RETUSTU/QGL-Launcher 目前无法访问。日期为宣传视频发布日。",
        reference: [
            {
                title: "B站：QGL启动器",
                url: "https://www.bilibili.com/video/BV1T5xq6UEgu"
            }
        ]
    },
    {
        name: "LCP 启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "仅有宣传视频",
        group: "desktop",
        dev: "薯鼠條",
        url: "https://www.bilibili.com/video/BV11Fx66REwf",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: [],
        license: "未知",
        lang: "未知",
        features: [],
        createdAt: "2026/10/31",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "信息仅见宣传视频。",
        reference: [
            {
                title: "B站：PCL被封了？我用大肥鱼做了LCP启动器！",
                url: "https://www.bilibili.com/video/BV11Fx66REwf"
            }
        ]
    },
    {
        name: "傻瓜 MC 启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "测试版仅网盘分发",
        group: "desktop",
        dev: "Valtis",
        url: "https://www.bilibili.com/video/BV1hKxx6sE1g",
        repo: "",
        state: "unknown",
        download: "unknown",
        platforms: [],
        license: "闭源",
        lang: "未知",
        features: [],
        createdAt: "2026/11/01",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "测试版，内置 AI 修复报错，作者称后续开源。目前仅通过网盘分发。",
        reference: [
            {
                title: "B站：傻瓜mc启动器 AI一键修复报错",
                url: "https://www.bilibili.com/video/BV1hKxx6sE1g"
            }
        ]
    },

    // ---------------- 移动端 ----------------
    {
        name: "PojavLauncher",
        dataFormats: ["pojav","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "移动端自有游戏目录；README 未列整合包规范",
        group: "mobile",
        dev: "PojavLauncherTeam",
        url: "https://github.com/PojavLauncherTeam/PojavLauncher",
        repo: "PojavLauncherTeam/PojavLauncher",
        state: "archived",
        download: "ok",
        platforms: ["android"],
        license: "LGPL-3.0",
        lang: "Java",
        features: [],
        createdAt: "2020/03/11",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "已归档，由 AngelAuraMC/Amethyst-Android 接替。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: []
    },
    {
        name: "HMCL-PE",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "Android 移植/自有目录；已停更，公开资料未确认继承 HMCL 全部格式",
        group: "mobile",
        dev: "HMCL-dev",
        url: "https://github.com/HMCL-dev/HMCL-PE",
        repo: "HMCL-dev/HMCL-PE",
        state: "archived",
        download: "ok",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Java",
        features: [],
        createdAt: "2022/08/18",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "HMCL 安卓版，仓库已归档。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: []
    },
    {
        name: "Fold Craft Launcher",
        dataFormats: ["fcl","vanilla-compatible"],
        dataDialects: ["hmcl"],
        modpackFormats: ["hmcl","mmc","cf","mr"],
        formatNote: "Android 自有布局，移植 HMCL 核心；沿用 HMCL 系格式能力",
        group: "mobile",
        dev: "FCL-Team",
        url: "https://github.com/FCL-Team/FoldCraftLauncher",
        repo: "FCL-Team/FoldCraftLauncher",
        state: "active",
        download: "ok",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Java",
        features: ["mirror", "authlib"],
        createdAt: "2022/10/19",
        updatedAt: "2027/01/01",
        downloadLog: [
            {
                date: "2026/10/25",
                text: "1.3.4.2：移除启动时的网络归属地查询与游戏下载的地区禁用逻辑，发布说明注明此次更新没有禁用大陆地区下载。",
                ref: "https://github.com/FCL-Team/FoldCraftLauncher/releases/tag/1.3.4.2"
            }
        ],
        note: "FCL，Android 启动器；核心功能来自 HMCL，后端现使用 Amethyst-Android（PojavLauncher 的继任分支）。",
        reference: []
    },
    {
        name: "Zalith Launcher",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "基于 PojavLauncher 的社区重制；公开资料未列整合包规范",
        group: "mobile",
        dev: "ZalithLauncher",
        url: "https://github.com/ZalithLauncher/ZalithLauncher",
        repo: "ZalithLauncher/ZalithLauncher",
        state: "archived",
        download: "ok",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Java / C",
        features: [],
        createdAt: "2023/09/22",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "因维护困难已归档，由 Zalith Launcher 2 接替。最后提交早于 2026/10/20，不含地区限制代码。",
        reference: [
            {
                title: "B站：手机也能玩 MC Java 版！ZalithLauncher 新版本",
                url: "https://www.bilibili.com/video/BV12BXvYEEx1"
            }
        ]
    },
    {
        name: "星尘启动器",
        dataFormats: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "仅见宣传资料",
        group: "mobile",
        dev: "StardustDev",
        url: "https://sl.nebulaguild.com",
        repo: "",
        state: "active",
        download: "unknown",
        platforms: ["android"],
        license: "未知",
        lang: "未知",
        features: [],
        createdAt: "2025/01/29",
        updatedAt: "2026/11/02",
        downloadLog: [],
        note: "SLauncher，星尘软件团队开发，支持 Android 7.0+，内置光影加载器与资源中心。最早以基岩版启动器亮相。日期为首个宣传视频发布日。",
        reference: [
            {
                title: "B站：全新的我的世界基岩版启动器 Slauncher",
                url: "https://www.bilibili.com/video/BV1EWFueEES6"
            },
            {
                title: "B站：全新的MC移动端启动器 | SLAUNCHER",
                url: "https://www.bilibili.com/video/BV125gkzuET9"
            }
        ]
    },
    {
        name: "Zalith Launcher 2",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "自有移动端实例布局；未见整合包规范说明",
        group: "mobile",
        dev: "ZalithLauncher",
        url: "https://www.zalithlauncher.cn",
        repo: "ZalithLauncher/ZalithLauncher2",
        state: "active",
        download: "limited",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Kotlin",
        features: ["mirror", "authlib"],
        createdAt: "2025/03/24",
        updatedAt: "2027/01/01",
        downloadLog: [
            {
                date: "2026/10/20",
                text: "2.7.2：因相关法律法规，中国大陆地区暂时无法下载游戏、下载安装整合包及使用陶瓦联机。",
                ref: "https://github.com/ZalithLauncher/ZalithLauncher2/releases/tag/2.7.2"
            }
        ],
        note: "与 Zalith Launcher 为两个不同项目；全新设计，使用 PojavLauncher 作为启动核心。",
        reference: [
            {
                title: "B站：【ZL2】新一代安卓端 MC Java 版启动器",
                url: "https://www.bilibili.com/video/BV1P5rLBWEZo"
            }
        ]
    },
    {
        name: "Amethyst (iOS)",
        dataFormats: ["pojav","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["unknown"],
        formatNote: "PojavLauncher iOS 的继任分支，移动端自有布局",
        group: "mobile",
        dev: "AngelAuraMC",
        url: "https://github.com/AngelAuraMC/Amethyst-iOS",
        repo: "AngelAuraMC/Amethyst-iOS",
        state: "active",
        download: "ok",
        platforms: ["ios"],
        license: "GPL-3.0",
        lang: "Objective-C",
        features: [],
        createdAt: "2025/05/16",
        updatedAt: "2027/01/01",
        downloadLog: [],
        note: "基于 PojavLauncher iOS 的 iOS / iPadOS 启动器。",
        reference: [
            {
                title: "B站：在iOS轻松启动JavaMC，附带两款改版",
                url: "https://www.bilibili.com/video/BV15GjJ69Eh4"
            }
        ]
    },
    {
        name: "QookiX Launcher Android",
        dataFormats: ["custom","vanilla-compatible"],
        dataDialects: ["unknown"],
        modpackFormats: ["mr","cf"],
        formatNote: "内置 Modrinth / CurseForge 搜索安装整合包",
        group: "mobile",
        dev: "ZhaYi",
        url: "https://www.qookix.cn",
        repo: "QookiX/QookiX-Launcher-Android",
        state: "active",
        download: "ok",
        platforms: ["android"],
        license: "GPL-3.0",
        lang: "Kotlin / Rust",
        features: ["mirror"],
        createdAt: "2026/09/05",
        updatedAt: "2026/11/03",
        downloadLog: [],
        note: "QookiX 启动器的 Android 版，支持多种渲染器，可与 QookiX 桌面端启动器搭配使用",
        reference: [
            {
                title: "B站：全新的MC启动器 | QookiX Launcher",
                url: "https://www.bilibili.com/video/BV1xvbp6UEo5"
            }
        ]
    }
];

// ------------------------------------------------------------
// 场外选手：非第三方启动器，但与"下载"有关
// ------------------------------------------------------------
const db_launchers_ex = [
    {
        name: "Minecraft 官方启动器",
        url: "https://www.minecraft.net/download",
        updatedAt: "2026/11/02",
        note: "Mojang 官方渠道，需要正版账号。"
    },
    {
        name: "BMCLAPI",
        url: "https://bmclapi2.bangbang93.com",
        updatedAt: "2026/11/02",
        note: "国内多数第三方启动器使用的 Minecraft 下载镜像，由 bangbang93 维护。"
    },
    {
        name: "PCL 2.99.0.0 更新日志",
        url: "https://github.com/Meloong-Git/PCL/releases/tag/2.99.0.0",
        updatedAt: "2026/11/02",
        note: "一切的起点。"
    },
    {
        name: "Minecraft Workbench",
        url: "https://www.bilibili.com/video/BV1c1sX6SEVt",
        updatedAt: "2026/11/02",
        note: "VS Code 插件，在编辑器里下载、启动 Minecraft Java 版。"
    }
];
