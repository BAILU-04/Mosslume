# Mosslume 开发与来源说明

更新于 2026-11-01。Mosslume 是本项目的对外名称；产品介绍、界面和新内容统一使用该名称。品牌名称与第三方代码、工具及美术的来源归属分别记录，不将复用的部分声明为独立原创。

## 版本与运行范围

[Mosslume Play 0.5.3](https://github.com/BAILU-04/Mosslume/releases/tag/v0.5.3) 是公开 0.5.2 分支的更新。离线木屋试玩使用独立存档，无需外部运行库。选择「加载游戏模组」时，请指定已安装且可信的 Mosslume 0.5.2 Apple 芯片版，仍需 Steam 和游戏授权。模组存档位于当前用户的 `Library/Application Support/Mosslume-Play-053`，不迁移旧存档。

本地可运行原型已迭代至 0.6.2，包含营地合作、首间木屋施工及像素木作 UI。本轮公开更新以品牌、介绍和实机图片为主，公开分支的游戏代码仍以此前 0.5.2 阶段快照为主，不代表本地全部后续功能已上传。

历史 [0.5.2 开发备份](https://github.com/BAILU-04/Mosslume/releases/tag/v0.5.2-dev.1) 和 [0.3.0 画面基线](https://github.com/BAILU-04/Mosslume/releases/tag/v0.3.0-visual-baseline.1) 均为历史开发构建，不能当作 0.6.2 最新独立发行。仓库当前没有承诺克隆即用或发布无需原游戏资源的独立安装包。

## 游戏系统来源

当前项目复用了 **Necesse 1.3.3** 的既有区域、寻路、库存、工作、战斗、存档和界面系统，并在其上加入本项目的世界、美术适配、AI 伙伴、任务及 UI。`source-rebuild/` 和 `rebuild/` 保留历史恢复源码与构建记录，它们不属于本项目独立从零编写的游戏引擎。

运行仍依赖合法获得的原游戏资源、相应运行库及原有 Steam 环境。原游戏代码和资源归属于其权利人；本项目不对这些部分额外授予使用或再分发授权，也不附加覆盖全部代码与素材的统一开源许可。原有来源、许可、版权声明和历史记录继续保留。

## 第三方组件与技术

| 部分 | 来源与使用范围 |
| --- | --- |
| 模型接入 | [AgentScope Java](https://github.com/agentscope-ai/agentscope-java)；本地后续版本实际使用模型客户端、ReActAgent 与受控工具调用。公开快照与本地构建的具体差别以上述版本说明为准。 |
| 角色记忆 | [AI Town](https://github.com/a16z-infra/ai-town)；公开历史版本保留部分机制适配，本地后续版本执行上游记忆排序处理体。没有将完整上游应用移植为本游戏。 |
| 剧情与建造 | 本地后续版本接入 [Blade Ink Java](https://github.com/bladecoder/blade-ink-java)、[Tiled](https://github.com/mapeditor/tiled) 的 Java 解析库及 [Mindcraft](https://github.com/mindcraft-bots/mindcraft) 行动管理代码。适配层连接真实任务、物资和存档。 |
| 光影、风动与水面 | 使用 [SDV-Radiance](https://github.com/PHUICMT/SDV-Radiance)、[Simple Wind Shader 2D](https://github.com/JaccomoLorenz/godot-simple-wind-shader-2d)、[GDQuest shaders](https://github.com/gdquest-demos/godot-shaders) 和 [Sharp Shimmerless Shader](../mosslume/third-party/Sharp-Shimmerless-Shader/README.md) 的部分代码、算法或设计思路，范围分别记录于第三方目录和视觉方案。 |
| 地形与动作 | FastNoiseLite 地形噪声，以及 libGDX Animation 的时间选帧思路；不代表完整嵌入了另一套游戏引擎。 |
| 像素字体 | 本地 0.6.2 使用 [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font) 2026.10.25，保留 OFL-1.1 与上游许可。 |

更具体的历史接入范围见 [模型运行依赖](../mod/dependencies/README.md)、[视觉方案](PLAN-REFERENCE-VISUALS-2026-10-24.md)、`third-party/`、`mod/resources/third-party/` 与 `mosslume/third-party/`。每个组件继续按其自身许可使用；不能因为统一产品品牌就删除第三方署名。

## 美术与截图

项目使用自有设计、AI 生成素材及用户提供的角色动画。封面是 AI 生成的概念插画，不能作为实机画质的证据。Boss 的原始角色和攻击素材保留其来源清单；用户提供素材不自动产生额外转授权。

介绍页的实机截图保留真实画面和版本标记。0.6.2 对话截图使用离线展示对白，不代表该截图完成了在线模型效果评测。图片出处与转换口径见 [图片说明](media/README.md)。

## 开发与数据

日常应用入口为 `~/Applications/Mosslume.app`，本地当前版本 0.6.2；存档仍为 `~/Library/Application Support/Mosslume-Life-Preview`。模型配置与存档分别保存，不随仓库提交。

历史构建脚本需要 Python 3、JDK 21（编译目标 Java 17）、macOS 构建工具及本机合法运行资源。若需复现，先检查原脚本中的本机 JDK 和工作目录路径，不能仅照抄当前工作机路径。更新前保存并退出，打包器会阻止覆盖仍运行的应用。

不要提交 API 密钥、个人存档、私有配置或费用日志。第三方组件自己的 LICENSE、NOTICE、COPYING 及代码头声明保持原样。
