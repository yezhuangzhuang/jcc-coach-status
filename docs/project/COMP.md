# 阵容码与 8 人对战数据库口径 v0（COMP-101）

> 状态：已定口径，COMP-102 已提取 40 条。
> 目标修正：需求 3 是“每局收录 8 人阵容码，建个人对战场库”，不是“每局给 8 个人打一个 0–100 分”。

## 0. 先对齐需求

- 每局 = 8 条玩家-对局记录，不只本人。
- 每行 = 一个玩家的阵容码 + 结果。
- 对局多了以后，按 comp_key 聚合出“这套阵容在我的对局里的表现”。
- 不在采集时给每个人拍分；强度是后验统计。

## 1. 三层 comp 标识

| 层 | 字段 | 用途 |
|---|---|---|
| 机器键 | comp_key | 去重、聚类、跨局统计 |
| 人话码 | comp_code | 人看的阵容名 |
| 家族 | comp_family | 粗粒度聚合，避免样本太碎 |

## 2. comp_code 结构

    comp_code = 主羁绊 / 副羁绊 - 核心单位
    comp_key  = sha1(版本|主羁绊ID|副羁绊ID|核心单位ID|核心五人ID排序)[:12]
    comp_family = 主羁绊 - 核心单位

规则：

- 主羁绊：最终棋盘上激活档位最高的羁绊；同档比单位数；再同比 ID。
- 副羁绊：激活档位第二高、且与主羁绊不同类（race/job 分开）；没有就写“无”。
- 核心单位：investment = cost*2 + star*2 + item_count*1.5 最高的单位。
- 召唤/乐器：不计入羁绊人数、不计入核心单位。
- 纹章/转职：v0 不自动加羁绊；带纹章降置信度。
- 不足 5 个可识别单位：comp_code=unknown，confidence=low。

## 3. 羁绊激活

数据来源：jcc_static.db 的 units.trait_api_json / traits / trait_effects。

- 对最终棋盘每个单位取 traits，去重计数。
- 达到 breakpoint 才算激活；tier = 不超过该人数的最高档。
- 只统计 category=standard/unlock，排除 summon。

## 4. 8 人对战数据库

每局存 8 行：

    player_match_comps(
      patch_id, match_id, chair, uin, name, is_me,
      rank, rank_status, hp, level,
      comp_key, comp_code, comp_family,
      core_unit_id, core_unit_name, confidence,
      board_json, items_json, hex_json, created_at
    )

rank_status：

- ranked：有最终名次
- survivor_unknown：客户端提前结束，未拿到最终名次

现在 12 局（2026-12-03 下午新客户端）：

- 96 行
- unknown=0
- ranked=79
- survivor_unknown=17
- 真人 73 行、AI 23 行
- 全部带 patch_id=s19-19.19.1

## 5. 聚合统计（不是每局评分）

    comp_stats(
      patch_id, comp_key,
      games, rank_known, unknown_ranks,
      top4_known, wins_known, avg_place_known,
      top4_rate_known, win_rate_known,
      contest_avg, rank_coverage
    )

规则：

- games：该 comp 出现的玩家-对局行数
- rank_known：有最终名次的行数
- top4_known / wins_known：只知道名次的行里统计
- rank_coverage：rank_known / games
- 只有 rank_coverage=1 且样本足够时，才可对外说完整 top4/win rate
- partial 数据只能写“已知名次中的表现”，不能写完整强度

## 6. 置信度

| 等级 | 条件 |
|---|---|
| high | 可识别单位 ≥8；核心/主坦装备齐全 |
| medium | 可识别单位 ≥6；装备缺一项 |
| low | 单位 <6，或 unknown，或带未映射纹章 |

低置信度不进强度结论。

## 7. 验收

- 12 局 × 8 人 = 96 条；unknown ≤10%。
- 同一 comp_key 的 comp_code 一致。
- 同一输入两次统计结果一致。
- partial 局必须标 rank_status，不拿血量猜名次。
- 人工抽 10 条，检查主/副羁绊、核心单位是否符合直觉。

## 8. 不做

- 不做每局 8 人 0–100 主观分。
- 不做“强度榜/上分保证”。
- 不做全服统计（没有公开数据）。
- 不做自动操作/实时 overlay。
- 不把玩家装备栏当作每棋子装备。
