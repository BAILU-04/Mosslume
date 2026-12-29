<h1 align="center">
  <img src="docs/readme/campMark.svg" width="51" align="absmiddle" alt=""> Mosslume
</h1>

<p align="center">AI 伙伴生存建造游戏。砍树、采石，在天黑前和伙伴盖好第一间木屋。</p>

<p align="center">
  <a href="https://bailu-04.github.io/#case-mosslume"><img src="docs/readme/tryCase.svg" alt="和伙伴一起建房，打开作品集交互演示" width="134"></a>&nbsp;
  <a href="#看看这个世界"><img src="docs/readme/openProject.svg" alt="实机画面" width="110"></a>
</p>

<p align="center"><strong><a href="https://github.com/BAILU-04/Mosslume/releases/download/v0.5.3/Mosslume-0.5.3-macOS-arm64.dmg" title="Mosslume Play 0.5.3 · Apple 芯片 · macOS 13+ · 未公证">下载 Mac 试玩 ↓</a></strong> · <a href="#共同建房">共同建房</a> · <a href="#看看这个世界">实机画面</a> · <a href="docs/cottage/README.md">验证记录</a> · <a href="docs/DEVELOPMENT.md">运行与来源</a></p>

## 说好一起建个家，伙伴会动手吗？

<a href="https://bailu-04.github.io/#case-mosslume"><img align="right" width="36%" src="https://raw.githubusercontent.com/BAILU-04/BAILU-04/dba172decfb794a51b8f35b17a747550238a8a55/assets/demos/mosslume.gif" alt="Mosslume 网页试玩 · 砍树、采石、请木匠开工，在第 26 步暂停并读档，盖好木屋后进屋。"></a>

<sub><strong>柴佳丽</strong>　/　产品负责人</sub>

**玩家的顾虑**　快天黑了，伙伴答应一起盖房。现在能放心去找食物吗？玩家得知道谁去取料、房子盖到了哪一步，以及临时叫停后还能不能接着盖。

**我的取舍**　我把首版的合作目标定为一间标准木屋。玩家决定何时开工，伙伴取料、走到现场，逐块铺地板。游戏每放好一件东西才记一步进度。中途停工，已经铺好的地板留在原地。

**实机验证**　在预置建材的测试世界里，伙伴暂停后继续，完成了 **65 次放置**。游戏只记下了一次“我们一起建了家”。

**[和伙伴一起建房 →](https://bailu-04.github.io/#case-mosslume)**

<br clear="all">

**[下载 Mac 试玩 0.5.3（DMG）](https://github.com/BAILU-04/Mosslume/releases/download/v0.5.3/Mosslume-0.5.3-macOS-arm64.dmg)**　Apple 芯片 · macOS 13+ · [安装说明和 SHA-256 校验](https://github.com/BAILU-04/Mosslume/releases/tag/v0.5.3)

打开镜像，将 Mosslume Play 拖入「应用程序」。这是本地签名、未经 Apple 公证的预览版。打开 Mosslume Play 可直接离线试玩「第一间木屋」。另附重编译的伙伴模组，需已有的 Mosslume 0.5.2 Apple 芯片版运行库和 Steam 游戏授权。模组使用单独存档，本包不含 Necesse 本体。

## 共同建房

| 清出空地 | 交给木匠 | 推门进屋 |
| --- | --- | --- |
| 点树和岩石，角色走过去挥斧、换镐。 | 点右侧木箱。木匠铺好几块地板后暂停，刷新页面，再点「继续上次」。 | 装好门，等窗灯亮起来。点木门进屋，看看木床放在哪儿。 |

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/media/house-site.webp"><img src="docs/media/house-site.webp" width="100%" alt="原型施工现场，伙伴正在铺木地板"></a>
      <strong>开工时，先看现场</strong><br>
      <sub>0.6.0 实机。对照施工计划，看伙伴走到工地后铺出的第一段地板。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/media/house-home.webp"><img src="docs/media/house-home.webp" width="100%" alt="同一测试世界里完成的木屋"></a>
      <strong>完工后，对照蓝图</strong><br>
      <sub>0.6.0 实机。42 块木地板、1 张橡木床、21 面木墙和 1 扇木门都已放好。</sub>
    </td>
  </tr>
</table>

动图录自[网页试玩](https://bailu-04.github.io/#case-mosslume)。演示使用项目角色和场景素材，预置建材、简化进屋操作，并加快了施工。点「自己玩」或直接接手。手动进度保存在当前浏览器。动图里，施工在第 26 步暂停，读档后从同一处继续。[施工计划与验证记录](docs/cottage/README.md)

<details>
<summary><strong>另一个玩法 · 让伙伴准备晚餐</strong></summary>

在试玩下方点「面包派工」。箱子里已经有 7 份面包，如果希望全部留作明天的干粮，应该搬 6 份去餐桌，还是让伙伴再做一批？

<p align="center">
  <a href="docs/media/camp-world.webp"><img src="docs/media/camp-world.webp" width="100%" alt="营地实机。伙伴在送达 20 份面粉后向玩家报告。"></a><br>
  <sub>第一单搬走 20 份面粉，来源箱还剩 80 份。第二单用这些面粉做面包。</sub>
</p>

### 同样送到 6 份，怎样判断任务做对了？

| 玩家指令 | 来源箱变化 | 工作记录 | 玩家看到的结果 |
| --- | --- | --- | --- |
| 搬运到箱子 | 原有面包从 7 份变成 1 份 | 搬运 6 份 | 目标箱有 6 份，没用面粉 |
| 制作并交付 | 消耗 12 份面粉 | 制作 6 份，再配送 6 份 | 目标箱有 6 份，原有面包留作补给 |

**怎么验证**　先按默认选项搬一次，再点「改试制作」回到相同的起点。安排制作后，试着在交接前找伙伴交谈。结束交谈，交给助手，送达后再点「读档核对」。

<sub>制作数据来自本地 0.6.1 实机验证，搬运面包是网页对照。练习不调用在线模型，也不读写玩家存档。[查看验证记录与限制](docs/camp/README.md)</sub>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/media/camp-panel.webp"><img src="docs/media/camp-panel.webp" width="100%" alt="营地事务面板，选择负责人、助手、来源箱、目标箱和工作台。"></a>
      <strong>派工前明确分工</strong><br>
      <sub>0.6.2 营地事务。先选指令，再指定伙伴和设施。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/media/camp-receipt.webp"><img src="docs/media/camp-receipt.webp" width="100%" alt="第一单面粉已交付 20 份，右栏显示实际入库数量。"></a>
      <strong>入库后再报完成</strong><br>
      <sub>0.6.1 搬运记录。右栏可核对目标仓库实际收到的数量。</sub>
    </td>
  </tr>
</table>

</details>

## 看看这个世界

单人玩家从海岸营地出发，采集木石、制作工具、探索荒野。回到营地后，可以和伙伴交谈、分工备餐，一起搭建木屋。

<sub>macOS 本地原型，复用 Necesse 的库存、工作、寻路等系统。0.5.3 模组基于公开的 0.5.2 快照更新。[开发与来源说明](docs/DEVELOPMENT.md) · [概念插画](docs/media/mosslume-cover.webp)</sub>

### 新的像素木作界面

<a href="docs/media/mosslume-title-0.6.2.webp"><img src="docs/media/mosslume-title-0.6.2.webp" alt="Mosslume 首页实机，木牌按钮显示继续游戏、新建世界、游戏设置和退出游戏" width="100%"></a>

<sub>0.6.2 本地开发实机。木牌按钮、纸面窗口与中文像素字体已接入游戏。</sub>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/media/mosslume-inventory-0.6.2.webp"><img src="docs/media/mosslume-inventory-0.6.2.webp" alt="Mosslume 像素风背包、装备与制作界面" width="100%"></a>
      <strong>整理行囊，准备出发</strong><br>
      <sub>背包、装备、制作与快捷栏。0.6.2 本地开发实机。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/media/mosslume-conversation-0.6.2.webp"><img src="docs/media/mosslume-conversation-0.6.2.webp" alt="Mosslume 两位角色在营地交谈，头顶显示中文像素气泡" width="100%"></a>
      <strong>话语留在角色身边</strong><br>
      <sub>实际气泡与聊天输入界面；对白为离线展示示例。0.6.2 本地开发实机。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/media/camp-day.webp"><img src="docs/media/camp-day.webp" alt="Mosslume 白天的海岸营地，林木、小径、房屋与工作区" width="100%"></a>
      <strong>海岸营地 · 白天</strong><br>
      <sub>林间小径、工作区与临海居住区。0.5.1 开发实机。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/media/camp-night.webp"><img src="docs/media/camp-night.webp" alt="Mosslume 夜间营火、窗灯与深色海面" width="100%"></a>
      <strong>营火亮起 · 夜晚</strong><br>
      <sub>窗灯、篝火与缓缓上升的荧光。0.5.1 开发实机。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/media/mushroom-forest.webp"><img src="docs/media/mushroom-forest.webp" alt="Mosslume 蘑菇林中的菌类植物和蘑菇屋" width="100%"></a>
      <strong>走入蘑菇林</strong><br>
      <sub>菌类植被、群系建筑与资源。较早阶段的开发画面。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/media/snowfield.webp"><img src="docs/media/snowfield.webp" alt="Mosslume 雪地中的林木、雪屋与动物" width="100%"></a>
      <strong>雪地中的足迹</strong><br>
      <sub>不同的地形、植被与居住环境。较早阶段的开发画面。</sub>
    </td>
  </tr>
</table>

截图来自不同开发阶段，保留实际界面与画面内容，没有补绘场景。[查看图片版本与来源](docs/media/README.md)。

## 与伙伴一起生活

| 你可以做什么 | 当前本地原型的体验 |
| --- | --- |
| **从一把工具开始** | 采集木石、种植、制作装备与设施，整理背包和仓库。 |
| **探索荒野** | 连续荒野按区域生成、加载和保存，沿途遇见不同地形、资源、动物与怪物。 |
| **直接和角色说话** | 靠近具名友好角色打字交谈，双方头顶显示聊天气泡；交谈时站定，结束后恢复活动。 |
| **积累共同经历** | 保存已确认的对话和事件，在后续交流中检索相关记忆。角色关系与社交倾向随事件变化。 |
| **安排营地分工** | 已招募伙伴接受跟随、守卫、回家及已支持的采收、搬运等工作。 |
| **一起准备补给** | 指定来源箱、工作台、成品数量与接收箱，安排制作与配送，查看实际进度和缺料情况。 |
| **一起建一间屋子** | 在共同计划中安排标准木屋，领取真实建材、分阶段施工，完成后留下共同经历。 |
| **准备迎战首领** | 石符术士与白发镰刃战士拥有不同技能、阶段变化和掉落。 |
| **看营地从白天进入夜晚** | 树冠风动、水面变化、营火与窗灯照明，以及植物、物品和岸边投影。 |

伙伴的行动要符合游戏里的真实条件。物资不足、道路受阻或遇到危险时，任务会暂停或提示原因；角色说“完成了”，还需要实际工作结果来确认。

## 近期开发

- **像素木作 UI**　首页、常用窗口、按钮、物品槽、输入与对话气泡统一风格，加入中文像素字体及左上状态栏。
- **营地合作**　从读取库存、提出工作到实际领取、制作与交付，加入暂停、继续及完成后的存档保护。公开快照中，遇到未知任务状态时会停止执行，保留进度并提醒玩家核对。
- **共同建房**　完成首间标准木屋的施工接入，材料与步骤实际核对。
- **持续完善**　更自然的风动、更清楚的反馈，以及更多能被玩家感知的伙伴活动。

远征、异地分营、完整自主经营和婚育仍是后续方向，暂不作为已完成玩法展示。

本页包含 0.6.2 本地开发进展。**0.5.3 下载为离线木屋试玩与公开分支的模组更新，不含本地 0.6.2 的全部功能**，具体版本和运行条件见 [开发与来源说明](docs/DEVELOPMENT.md)。

---

Mosslume · 探索荒野，建设营地，和伙伴一起生活。

[开发与来源说明](docs/DEVELOPMENT.md) · [图片来源](docs/media/README.md) · [历史开发记录](docs/IMPLEMENTATION-0.5.2-r8-combat-bosses.md)

各部分按其原有授权范围使用，仓库公开不代表全部代码与素材获得统一开源授权。
