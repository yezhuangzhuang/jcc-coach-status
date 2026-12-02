# 风险登记

| ID | 风险 | 概率 | 影响 | 对策 | Owner | 复审 |
|---|---|---|---|---|---|---|
| R1 | InGameEquipInfos 的 hero 字段是实际装备还是候选，语义未证实 | 高 | 高 | 主表标 medium-high；UnitData 交叉；DEC-002 专项验证 | lead | 2026-12-06 |
| R2 | 游戏运行中日志被独占；采集只能等关闭/滚动，不能保证即时 | 中 | 高 | watcher 默认 10 分钟轮询 + 30 秒稳定窗口；关闭后自动补采；不承诺 0 秒 | lead | 2026-12-13 |
| R3 | 官方 CDN 版本漂移/字段变 | 中 | 高 | manifest + sha；每日 fetch；diff 后原子替换 | lead | 2026-12-13 |
| R4 | 阵容码定义和评分没有真值 | 高 | 高 | 先写 DEC-001；小样本人工验证；不宣称强度 | lead | 2026-12-20 |
| R5 | 范围膨胀，5 条需求同时开工 | 高 | 高 | 每 cycle 一个 outcome；WIP ≤2；新需求先 Issue | lead | 每周 |
| R6 | GitHub 依赖/网络/权限失败 | 中 | 中 | 本地 BOARD.md + project_snapshot.json 兜底 | lead | 每周 |
| R7 | 5 局 JSON 含玩家 UIN/名字 | 中 | 中 | 私有仓库；原始客户端日志不入库；必要时脱敏 | lead | 2026-12-06 |
| R8 | 用户仍然看不到进度 | 中 | 高 | STATUS.md 一屏 + 周复盘 + 看板 URL | lead | 2026-12-06 |
