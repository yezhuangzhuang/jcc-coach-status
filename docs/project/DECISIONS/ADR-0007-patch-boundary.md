# ADR-0007：版本边界与 patch 注册表

- 状态：Accepted
- 日期：2026-12-02
- 关联：DATA-103

## 背景

用户要求以**版本更新**为边界，而不是固定每周；版本一变，阵容强度样本要重新开账。客户端日志里能确认 SetID=19，但没有稳定的 game version 字段。

## 决定

- 权威版本源：官方 CDN manifest 的 record.version。
- tools/patch_registry.py 维护 data/patches.json。
- 版本变化：关闭旧 patch，复制旧静态库到 data/static/patches/，创建新 patch。
- 对局按 match.start 落在 patch 时间窗内归属；当前 5 局都是 s19-19.19.1。
- comp_stats 必须带 patch_id，不跨 patch 合并强度。
- 每个 patch 保存自己的静态库，旧局回算不使用新库。
- 版本检测延迟（每天 06:00）可能漏掉边界局；边界先按 time_window 记，后续可加 patch_confidence=boundary 排除统计。

## 后果

- 版本一变，看板/统计切到新 patch；历史保留趋势。
- 没有版本号日志时，只能按检测时间划界；边界局不宣称精确。
- COMP-102 的 40 条阵容码必须带 patch_id。
