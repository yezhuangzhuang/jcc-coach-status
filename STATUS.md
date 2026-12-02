# 项目状态

> 自动生成，勿手改。源：tools/project_snapshot.json；生成器：tools/project_sync.py。

## 现在

- 项目：金铲铲陪练
- 阶段：data-layer-v0.1
- 当前 cycle：2026-W51（2026-12-02 → 2026-12-20）
- 本 cycle 唯一结果：静态库每日刷新 + 版本 diff
- 仓库：https://github.com/yezhuangzhuang/jcc-coach
- Issues：https://github.com/yezhuangzhuang/jcc-coach/issues
- 公开镜像：https://github.com/yezhuangzhuang/jcc-coach-status
- 公开驾驶舱：https://yezhuangzhuang.github.io/jcc-coach-status/
- 更新时间：2026-12-02

## 指标

| 指标 | 值 |
|---|---:|
| Done / 总工作项 | 12 / 36 |
| Done 证据覆盖 | 12/12 (100%) |
| In Progress（含 Epic） | 2 |
| Blocked | 0 |
| Ready | 1 |
| WIP 上限 | 2 |

## 当前 cycle

| ID | 工作项 | 状态 | 类型 | Owner |
|---|---|---|---|---|
| E1 | 静态数据 v1 | In Progress | Epic | lead |
| E2 | 对局数据 v1 | In Progress | Epic | lead |
| E3 | 阵容码库 v1 | Backlog | Epic | lead |
| DATA-101 | 静态库每日刷新 + 版本 diff | Done | Task | lead |
| COMP-101 | 定义阵容码与评分口径 | Backlog | Decision | lead |
| COMP-102 | 从 5 局提取 8 人阵容码 | Backlog | Task | lead |
| DEC-003 | 问答模型/范围/拒答 | Backlog | Decision | lead |

## 进行中

- E1 静态数据 v1（Static）
- E2 对局数据 v1（Log）

## 阻塞

（无）

## 下一步 Ready

- LOG-102 规范化对局 schema + API（M，验收：统一 matches 表/JSON schema；查询 API 返回 8 人/回合/装备）

## 里程碑

| ID | 里程碑 | 结果 | 目标 | 状态 | 进度 |
|---|---|---|---|---|---:|
| M0 | Project OS | 仓库/看板/STATUS/CI/第一次复盘 | 2026-12-06 | Done | 100% |
| M1 | Data Layer v1 | 每日刷新 + 全量对局 watcher + 数据 API | 2026-12-13 | Backlog | 56% |
| M2 | Comp DB v1 | 8 人阵容码 + 实时评分 + 验证 | 2026-12-20 | Backlog | 0% |
| M3 | Q&A v1 | 全库问答 + 引用 + 拒答 + 评测 | 2026-12-27 | Backlog | 0% |
| M4 | Decision v1 | 可插拔局内决策接口 + 回放 | 2027-01-10 | Backlog | 0% |
| M5 | Product v1 | 日常入口 + 反馈闭环 | 2027-01-24 | Backlog | 0% |

## 决策队列

- COMP-101 定义阵容码与评分口径（Backlog）
- DEC-102 决策边界与安全（Backlog）
- DEC-001 阵容码定义/评分口径（Backlog）
- DEC-002 装备 hero 字段语义（Backlog）
- DEC-003 问答模型/范围/拒答（Backlog）
- DEC-004 局内决策接口/是否自动操作（Backlog）
- DEC-005 日志独占的采集触发（Backlog）
- DEC-006 产品形态/实时边界（Backlog）

## 诚实边界

- 数据层 v0.1 已验收，但不是最终 v1；装备主表行覆盖 49%–57%，UnitData 交叉 20.6%–35.2%。
- 当前日志被游戏独占，只能在滚动/关闭后读。
- 1/2 名未给最终名次；单位 18573 缺名字。
- 需求 3/4/5 未开始；不要用 5 局样本宣称强度。

## 入口

- 章程：docs/project/CHARTER.md
- 路线图：docs/project/ROADMAP.md
- 风险：docs/project/RISKS.md
- 完成定义：docs/project/DEFINITION-OF-DONE.md
- 本地看板：docs/project/BOARD.md
- 阅读指南：docs/project/HOW-TO-READ.md
- 本地 HTML：STATUS.html（GitHub 网页打不开时用）
