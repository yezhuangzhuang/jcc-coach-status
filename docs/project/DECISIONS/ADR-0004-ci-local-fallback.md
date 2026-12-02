# ADR-0004：本地 CI 作为当前门禁，GitHub Actions 待 workflow scope

- 状态：Accepted
- 日期：2026-12-02

## 背景

推送 GitHub Actions 工作流需要 token 的 workflow scope；当前 gh token 只有 repo/read:org/gist。GitHub 拒绝创建 .github/workflows/ci.yml。

## 决定

- 本仓库先不提交 GitHub Actions workflow；.github/workflows/ci.yml 留在本地并加入 .gitignore。
- tools/ci_local.py 作为当前 CI 门，跑单测/静态审计/5 局校验/project_sync --check。
- 每次 commit 前跑 python tools/ci_local.py；CI 绿以本地输出为准。
- 等到 workflow scope 可用，再把 ci.yml 提交并切换为 GitHub Actions；不改变检查内容。

## 后果

- 现在不会被 workflow scope 卡住。
- GitHub 网页上没有 Actions 绿勾；STATUS/提交说明里写本地 CI 结果。
- 这不是长期方案；ADR-0004 复审日期 2026-12-06。
