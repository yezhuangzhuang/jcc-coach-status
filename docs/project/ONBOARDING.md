# 接手说明

## 当前状态

数据层 v1 已跑通；需求 3 已有 40 条 8 人阵容码，但完整强度被 8 个 survivor 名次卡住；需求 4/5 未开始。

## 目录

- static_data/：官方 CDN 抓取、建库、审计。
- logparse/：客户端日志帧解析、对局提取、校验。
- data/：静态库、原始快照、5 局 JSON、审计/校验产物。
- tests/：数据层测试。
- docs/project/：章程、路线图、风险、ADR、周复盘。
- tools/project_sync.py：生成 STATUS.md / BOARD.md，做项目卫生检查。

## 常用命令

    python static_data/fetch_official.py
    python static_data/build_static.py
    python static_data/audit.py
    python static_data/refresh.py --once
    python static_data/refresh.py --loop --hour 6
    python logparse/extract.py --date 2026_11_20
    python logparse/watch.py --once
    python logparse/watch.py
    python logparse/build_match_db.py
    python api/server.py --port 8767
    python logparse/verify.py
    python -m unittest discover -s tests -v
    python tools/project_sync.py --write
    python tools/project_sync.py --check
    python tools/build_dashboard.py

## 日志路径

    D:/Program Files/2022PBE_Release/jkchess/Game/x64/package/yxzg/net

换机器/换 BETA 用 --dir 指定。

## 规则

- 先看 docs/project/CHARTER.md 和 DEFINITION-OF-DONE.md。
- 一次只做一个 In Progress；WIP ≤ 2。
- 完成必须留 Evidence。
- 架构/数据口径变化写 ADR，不改完就算。
