# 怎么看这个项目

## 先看 60 秒

直接打开公开驾驶舱：https://yezhuangzhuang.github.io/jcc-coach-status/ 。这是最直观的入口，不用登录。也可以打开公开镜像 STATUS.md，从上往下看 5 块。主仓库是私有的，未登录会 404；公开镜像只含状态文档，不含代码/对局/玩家数据。

1. 现在：项目阶段、当前 cycle、本 cycle 唯一结果。
2. 指标：Done / 总工作项、Done 证据覆盖、In Progress、Blocked、Ready。
3. 当前 cycle：这一周承诺的工作项和状态。
4. 下一步 Ready：接下来可以开工的项，按顺序。
5. 里程碑：M0–M5 的目标、日期、进度。

如果只看一行：看“本 cycle 唯一结果”和“下一步 Ready”。

## 如果 GitHub 网页打不开

当前机器上 github.com 的 443 不可达，api.github.com 可达；不是仓库/权限问题。用本地镜像：

- 打开 D:/deepseekh/jcc_coach/STATUS.html
- 重新生成：python tools/render_html.py
- 本地 JSON 源：tools/project_snapshot.json

## 再看细节

| 想知道 | 打开 | 看什么 |
|---|---|---|
| 每项工作现在什么状态 | docs/project/BOARD.md | Backlog / Ready / In Progress / Review / Blocked / Done 六列 |
| 某项为什么算完成 | BOARD 的 Done 列 | Evidence 列；没有证据就不算完成 |
| 这项工作的验收是什么 | GitHub Issues 或 BOARD | Acceptance 字段 |
| 路线图靠不靠谱 | docs/project/ROADMAP.md | M0–M5 的结果和目标日期 |
| 这周复盘了什么 | docs/project/WEEKLY/2026-W49.md | 实际、指标、下周只改一个点 |
| 决策/架构为什么这样 | docs/project/DECISIONS/ | ADR-0001 到 ADR-0005 |

## GitHub Issues 怎么筛

- 所有任务：https://github.com/yezhuangzhuang/jcc-coach/issues
- 只看 Epic：label 过滤 epic
- 只看某个里程碑：milestone 过滤 M0 Project OS
- 只看没做完的：默认 open
- 已完成：is:closed

Issue 标题前缀就是 ID，例如 [LOG-101]，和 STATUS/BOARD 对得上。

## 怎么判断“是不是真的做完了”

只看 Evidence，不听口头：

- 命令 + 退出码/输出
- 文件路径
- 审计 JSON / 校验 JSON
- GitHub Issue/commit/CI 链接

没有 Evidence 的 Done 是假的；项目检查 python tools/project_sync.py --check 会拦截。

## 现在为什么看起来“没有进行中”

M0 Project OS 已经完成：仓库、看板、STATUS、本地 CI、第一次周复盘都做完了。
下一个 cycle 还没正式启动，所以 In Progress 是 0，Ready 里排着 LOG-101 全量对局 watcher 和 DATA-101 每日刷新。

## 每天 1 分钟

- 看 STATUS 的“指标”和“当前 cycle”。
- 看 BOARD 的 In Progress / Blocked。
- 有变化就更新 tools/project_snapshot.json，跑 python tools/project_sync.py --write。

## 每周 10 分钟

- 看 ROADMAP 的里程碑进度。
- 看 WEEKLY 里上周的“下周只改一个点”。
- 确认下个 cycle 仍然只有一个结果。
