# ADR-0003：GitHub Issues 作为任务记录，本地 BOARD 作为可观测层

- 状态：Accepted
- 日期：2026-12-02

## 背景

GitHub Projects 需要 project scope；当前 gh token 只有 repo/read:org/gist。不能让治理依赖一次额外授权。

## 决策

- GitHub Issues + Milestones：任务/验收/证据的 durable 记录；用 label 表示 area/type/priority/status。
- project_snapshot.json：本地任务账本；包含 status/acceptance/evidence/owner/write_scope。
- project_sync.py：从 snapshot 生成 STATUS.md 和 BOARD.md；--check 做 WIP/证据/字段校验。
- GitHub Projects v2：等 project scope 可用后再建，只做视图，不成为第二事实源。

## 后果

- 无需额外授权即可开始。
- Issues 和 snapshot 可能短暂不一致；每周复盘同步一次，后续再做自动同步。
- 看板 URL 暂时用 Issues 列表 + 本地 BOARD.md；不是 GitHub Project 视图。
