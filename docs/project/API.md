# 对局查询 API（LOG-102）

## 启动

    python api/server.py --port 8767

或双击 启动API.bat。默认只监听 127.0.0.1。

## 数据

- data/jcc_matches.db：由 logparse/build_match_db.py 从 5 局 JSON 生成
- data/jcc_static.db：静态库
- data/jcc_comps.db：comp/build_comps.py 生成的 8 人阵容码（当前 40 行）

重建：

    python logparse/build_match_db.py

## 端点

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | /api/health | 匹配库/静态库计数 |
| GET | /api/matches?limit=50 | 对局列表 |
| GET | /api/matches/{id} | 对局摘要 + 子资源链接 |
| GET | /api/matches/{id}/players | 8 人座位/UIN/名次 |
| GET | /api/matches/{id}/turns?chair= | 每回合 HP |
| GET | /api/matches/{id}/boards?chair=&turn= | 棋盘 |
| GET | /api/matches/{id}/unit-items?chair= | 单位装备 |
| GET | /api/matches/{id}/items?chair= | 玩家装备栏 |
| GET | /api/matches/{id}/hex | 海克斯 |
| GET | /api/matches/{id}/snapshots | 自己/观察快照 |
| GET | /api/comps?patch=&limit= | 阵容码列表 |
| GET | /api/comps/{comp_key} | 阵容码 + 8 人记录 |
| GET | /api/comps/stats?patch= | 阵容统计（COMP-103 前为空） |
| GET | /api/matches/{id}/comps | 该局 8 人阵容码 |
| GET | /api/static/units?q= | 单位搜索 |
| GET | /api/static/items?q= | 装备搜索 |
| GET | /api/static/augments?q= | 海克斯搜索 |
| GET | /api/static/traits?q= | 羁绊搜索 |

## 示例

    curl.exe http://127.0.0.1:8767/api/health
    curl.exe http://127.0.0.1:8767/api/matches?limit=2
    curl.exe http://127.0.0.1:8767/api/matches/85027433204211328/turns

中文查询参数请用浏览器或 URL 编码，curl 直接塞中文会 400。

## 边界

- 只读；无写接口。
- 默认不对外网开放；要局域网访问用 --host 0.0.0.0，风险自负。
- 装备主表仍有 medium-high 置信度，API 返回 source/confidence，不隐藏。
