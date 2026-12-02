# ADR-0005：免费私有仓库无 branch protection，采用约定 + 本地 CI

- 状态：Accepted
- 日期：2026-12-02

## 背景

main branch protection API 返回 403：GitHub 免费私有仓库不支持该功能，需要 Pro 或改为 public。

## 决定

- 不把仓库改成 public；数据含玩家 UIN/名字。
- 采用团队约定：main 只由 lead 合并；非琐碎改动用 PR/分支；每次合并前跑 python tools/ci_local.py。
- GitHub Actions 暂缺 workflow scope；本地 CI 是当前门禁（ADR-0004）。
- 等仓库升级 Pro 或改成 public 后，再启用 main protection；不改变检查内容。

## 后果

- 没有服务端强制保护，只有流程 + 本地门禁。
- 每周复盘检查 main 提交历史，发现直接 push 的非琐碎改动要补 PR/说明。
- 复审日期 2026-12-06。
