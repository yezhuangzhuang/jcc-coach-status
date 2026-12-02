# ADR-0001：用 Project OS 管理项目

- 状态：Accepted
- 日期：2026-12-02
- 决策者：lead（待用户确认）

## 背景

项目已有数据层代码和验收报告，但没有 git、issue、看板、状态页；进度只存在于对话。用户对项目观测为零。

## 选项

1. Jira/SAFe：仪式重，单人 + AI 不适用。
2. Linear：体验好，但依赖付费 SaaS 和账号。
3. GitHub Issues + 本地 BOARD/STATUS：用现有仓库权限；无 project scope 时也能跑。
4. 纯 Markdown：简单，但无法检查完成/证据。

## 决策

采用选项 3：GitHub 私有仓库 + Issues/Milestones 作为 durable 记录；本地 project_snapshot.json 生成 BOARD.md 和 STATUS.md；tools/project_sync.py --check 作为 CI 门。

GitHub Projects v2 需要 project scope；当前 token 没有。等 scope 可用后，再把本地字段映射到 Project，不改变事实源。

## 后果

- 现在就能用，不依赖额外授权。
- GitHub 网页上看到 Issues/Milestones；本地 STATUS 一屏看全。
- 需要维护 snapshot；project_sync 负责生成和检查。
