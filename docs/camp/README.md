# 营地事务的验收记录

[安排伙伴做面包](https://bailu-04.github.io/#case-mosslume) · [回到项目](../../README.md) · [截图来源](../media/README.md)

## 为什么要在箱子里先放 7 份面包？

玩家要求新做 6 份。箱里故意放够现货，才能检验伙伴有没有直接拿走旧面包。只看目标仓库，两种做法都能送到 6 份。因此验收时还要核对配方消耗和实际制作数量。

## 本地原型的实机记录

下表摘录自 0.6.1 的 `camp-food-05` 两次运行。测试预置物资与设施，走游戏的工作队列、领取、移动、制作和入库流程。该次测试没有调用付费模型。

| 环节 | 如何判断 | 观测结果 |
| --- | --- | --- |
| 指定搬运 | 只送要求的份数 | 初始 100 份面粉，来源剩 80，目标收到 20。[查看回执](../media/camp-receipt.webp) |
| 主工制作 | 来源箱已有 7 份面包，每份新面包需要 2 份面粉 | 剩余面粉 68 份，实际制作 6 份 |
| 助手交付 | 主工先放回来源箱，助手只接手本单成品 | 目标面包 6 份，实际送达 6 份，订单完成 |
| 玩家交谈 | 打开对话输入框，观察角色位置和进度 | 约 1.21 秒内最大位移为 0，回执序号保持 2，结束后继续工作 |
| 完成后读档 | 新进程载入已完成订单 | 已完成订单检查通过。本次未测工作中途退出后重启 |

<details>
<summary>查看原记录中的核对字段</summary>

`initial/native-checks.json` 中的 `campWork` 字段节选

```json
{
  "recipe": {"nativeIngredients":{"flour":2},"itemId":"bread","amount":6},
  "exactDelivery": {"targetReceived":20,"sourceRemaining":80,"pauseResume":true},
  "craftDelivery": {"sourcePreexistingProduct":7,"delivered":6,"targetProduct":6,"crafted":6,"sourceRawLeft":68},
  "conversationUi": {"heldMillis":1210,"maxDrift":0.0,"actualComposer":true,"nativeLease":true,"receiptStayed":2},
  "paidRequests": 0,
  "passed": true
}
```

`reload/native-checks-reload.json` 中的 `campWork` 字段节选

```json
{"reloadCompletedOrders":true,"midWorkDiskRestartTested":false,"passed":true}
```

</details>

## 网页练习怎样复核

1. 直接点「安排这项工作」，把现货送到目标箱。原有面包剩 1 份，新做数量为 0。这个分支是对照推演。
2. 点「改试制作」恢复相同库存。选择「制作并交付」，安排工作，再与伙伴交谈。交谈时不能交接。
3. 结束交谈，交给助手。核对面粉还剩 68 份，已制作 6 份，目标箱为 0。送达后再读档，目标箱仍为 6 份。

网页用 [Robot](https://github.com/matthewp/robot) 1.4.0 管理[工单状态](campWork.mjs)，保留[原许可](LICENSE.robot3)。在仓库根目录运行 `node --test docs/camp/campWork.test.mjs` 可验证搬运、交谈和重复交付保护。网页只在内存中重放一张订单，浏览器刷新即重置。游戏版本及依赖见[开发说明](../DEVELOPMENT.md)。

## 公开快照的伙伴任务存档

[伙伴任务](../../mod/src/localforest/tasks/CompanionTask.java)在已完成、已取消或已失败后会忽略迟到的状态变更。加载旧档时，未完成的任务先暂停。遇到无法识别的状态时停止执行，保留任务编号与进度，提示玩家先核对仓库。

使用本机游戏运行库运行了[独立存档检查](../../mod/tests/localforest/tasks/CompanionTaskSaveTest.java)，覆盖任务编号、中文反馈、完成后重复回调和未知状态。这个检查只验证公开快照中的任务读写，和上面的 0.6.1 实机演示分开记录。
