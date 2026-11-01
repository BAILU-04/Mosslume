<div align="center">

# Mosslume

**在荒野安顿下来，和伙伴一起生活。**

A pixel-art survival game with AI companions.

**开发中** · macOS · 单人冒险 · AI 伙伴 · 营地建造

[看看这个世界](#看看这个世界) · [与伙伴一起生活](#与伙伴一起生活) · [近期开发](#近期开发) · [开发与来源](docs/DEVELOPMENT.md)

<img src="docs/media/mosslume-cover.webp" alt="Mosslume 概念插画：海岸木屋、营火、田园和伙伴" width="100%">

<sub>封面为世界概念插画；下方为真实开发画面。</sub>

</div>

Mosslume 是一款围绕 **探索、采集、制作与伙伴生活** 展开的像素生存建造游戏。带上一把工具，从海岸营地出发，寻找荒野里的资源与遗迹。夜幕降临时，回到亮着窗灯的小屋，和伙伴一起准备晚餐。

你可以直接和角色打字交谈，让共同的经历成为之后交流的一部分。已经加入营地的伙伴能够跟随、守卫和参与工作，也能与你商量一次制作、一批补给或一间新屋。

项目仍处于可玩原型阶段，正在持续完善角色行为、场景表现和探索体验。

## 看看这个世界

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
- **营地合作**　从读取库存、提出工作到实际领取、制作与交付，加入暂停、继续及完成后的存档保护。
- **共同建房**　完成首间标准木屋的施工接入，材料与步骤实际核对。
- **持续完善**　更自然的风动、更清楚的反馈，以及更多能被玩家感知的伙伴活动。

远征、异地分营、完整自主经营和婚育仍是后续方向，暂不作为已完成玩法展示。

本页包含 0.6.2 本地开发进展。**公开源码快照与历史下载尚未全部同步到该版本**，具体版本和运行条件见 [开发与来源说明](docs/DEVELOPMENT.md)。

---

Mosslume · 探索荒野，建设营地，和伙伴一起生活。

[开发与来源说明](docs/DEVELOPMENT.md) · [图片来源](docs/media/README.md) · [历史开发记录](docs/IMPLEMENTATION-0.5.2-r8-combat-bosses.md)

各部分按其原有授权范围使用，仓库公开不代表全部代码与素材获得统一开源授权。
