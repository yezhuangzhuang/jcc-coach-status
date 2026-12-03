# 项目看板（本地）

> 自动生成，勿手改。源：tools/project_snapshot.json。
> GitHub Issues/Milestones 是 durable 记录；本文件是可读镜像。

## Backlog（16）

| ID | 工作项 | 类型 | Area | Milestone | Owner | 验收/证据 |
|---|---|---|---|---|---|---|
| E4 | 数据库问答 v1 | Epic | QA | M3 | lead | 全库问答 + 引用 + 拒答 + 评测 |
| E5 | 局内决策 v1 | Epic | Decision | M4 | lead | 可插拔接口 + 事件流 + 回放 |
| E6 | 产品化 v1 | Epic | UI | M5 | lead | 日常入口 + 反馈闭环 |
| QA-101 | 全库检索层 | Task | QA | M3 | lead | 问题能检索到单位/装备/海克斯/羁绊/对局 |
| QA-102 | 引用与拒答 | Task | QA | M3 | lead | 每个答案带 source/version；无依据明确拒答 |
| QA-103 | 问答评测集 | Task | QA | M3 | lead | 50 题含事实/边界/拒答；报告准确率与错误类型 |
| DEC-101 | 决策引擎接口与回放 | Task | Decision | M4 | lead | 插件接口、输入事件、输出建议；回放一局 |
| DEC-102 | 决策边界与安全 | Decision | Decision | M4 | lead | 明确不自动操作/不注入；建议可解释 |
| PROD-101 | 日常入口与看板 | Task | UI | M5 | lead | 一页打开：今日对局/训练点/数据状态 |
| PROD-102 | 反馈闭环 | Task | UI | M5 | lead | 用户标记有用/无用；进入下周 cycle |
| DEC-001 | 阵容码定义/评分口径 | Decision | Comp | M2 | lead | ADR 写清定义、比较、公式、置信度 |
| DEC-002 | 装备 hero 字段语义 | Decision | Log | M1 | lead | 用 5 局+人工抽样判定实际/候选；更新置信度 |
| DEC-003 | 问答模型/范围/拒答 | Decision | QA | M3 | lead | 写清模型、检索范围、引用格式、拒答标准 |
| DEC-004 | 局内决策接口/是否自动操作 | Decision | Decision | M4 | lead | 接口草案、允许/禁止动作、失败模式 |
| DEC-005 | 日志独占的采集触发 | Decision | Log | M1 | lead | 滚动/关闭/其他触发方式的可行性与限制 |
| DEC-006 | 产品形态/实时边界 | Decision | UI | M5 | lead | 网页/桌面/overlay 取舍；明确不做实时操作 |

## Ready（0）

（无）

## In Progress（1）

| ID | 工作项 | 类型 | Area | Milestone | Owner | 验收/证据 |
|---|---|---|---|---|---|---|
| E3 | 8 人对战数据库 + 阵容强度 | Epic | Comp | M2 | lead | 每局 8 人阵容码入库；按 patch/comp 聚合强度；不做每局 8 人主观分 |

## Review（0）

（无）

## Blocked（1）

| ID | 工作项 | 类型 | Area | Milestone | Owner | 验收/证据 |
|---|---|---|---|---|---|---|
| COMP-103 | 8 人阵容强度统计 + 验证 | Task | Comp | M2 | lead | 补齐全 8 人名次后算 top4/win/avg_place；partial 只做已知名次统计 |

## Done（19）

| ID | 工作项 | 类型 | Area | Milestone | Owner | 验收/证据 |
|---|---|---|---|---|---|---|
| E0 | 项目治理 | Epic | Governance | M0 | lead | STATUS.md; docs/project/BOARD.md; https://github.com/yezhuangzhuang/jcc-coach/issues |
| E1 | 静态数据 v1 | Epic | Static | M1 | lead | data/jcc_static.db; static_data/refresh.py; api/server.py; docs/project/API.md |
| E2 | 对局数据 v1 | Epic | Log | M1 | lead | logparse/watch.py; logparse/build_match_db.py; api/server.py; data/jcc_matches.db |
| DATA-001 | 官方静态库 v0.1 | Task | Static | M1 | lead | data/static_audit.json; docs/acceptance/data-layer-2026-12-02.md |
| DATA-002 | 5 局日志解析 v0.1 | Task | Log | M1 | lead | data/matches/verify.json; docs/acceptance/data-layer-2026-12-02.md |
| DATA-003 | 单位装备主表 v0.1 | Task | Log | M1 | lead | data/matches/verify.json |
| OPS-001 | 初始化 git 与私有仓库 | Task | Governance | M0 | lead | https://github.com/yezhuangzhuang/jcc-coach; ADR-0005 |
| OPS-002 | 项目文档与 ADR 骨架 | Task | Governance | M0 | lead | docs/project/ |
| OPS-003 | STATUS/BOARD 生成器 | Task | Governance | M0 | lead | tools/project_sync.py; STATUS.md; docs/project/BOARD.md |
| OPS-004 | CI 与项目卫生门 | Task | Governance | M0 | lead | tools/ci_local.py; ADR-0004 |
| OPS-005 | 第一次周复盘 | Task | Governance | M0 | lead | docs/project/WEEKLY/2026-W49.md |
| OPS-006 | GitHub Issues 与 Milestones 镜像 | Task | Governance | M0 | lead | https://github.com/yezhuangzhuang/jcc-coach/issues; tools/issue_map.json |
| DATA-101 | 静态库每日刷新 + 版本 diff | Task | Static | M1 | lead | static_data/refresh.py; data/refresh_report.json; data/static_active.json; docs/acceptance/data-101-2026-12-02.md; tests/test_refresh.py |
| LOG-101 | 全量对局 watcher | Task | Log | M1 | lead | logparse/watch.py; data/watch_report.json; docs/acceptance/log-101-2026-12-02.md; tests/test_watcher.py |
| LOG-102 | 规范化对局 schema + API | Task | Log | M1 | lead | logparse/build_match_db.py; api/server.py; data/jcc_matches.db; docs/project/API.md; docs/acceptance/log-102-2026-12-02.md; tests/test_match_db.py |
| DATA-102 | 静态数据查询 API | Task | Static | M1 | lead | api/server.py (/api/static/*); docs/project/API.md |
| COMP-101 | 定义阵容码与 8 人收录口径 | Decision | Comp | M2 | lead | docs/project/COMP.md; docs/project/DECISIONS/ADR-0006-comp-code-and-scoring.md |
| COMP-102 | 从 12 局提取 8 人阵容码 | Task | Comp | M2 | lead | comp/build_comps.py; data/jcc_comps.db; docs/project/COMP.md; tests/test_comp.py |
| DATA-103 | 版本边界与 patch 注册表 | Task | Log | M1 | lead | tools/patch_registry.py; data/patches.json; docs/project/DECISIONS/ADR-0007-patch-boundary.md; tests/test_patch_registry.py |
