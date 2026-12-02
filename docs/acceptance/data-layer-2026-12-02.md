# 数据层验收：金铲铲客户端日志（2026-12-02）

> 范围：第 1 条静态库 + 第 2 条对局解析。只读日志，不读图、不解密客户端包。

## 结论

静态库 100/173/341/49 与官方 12/02 快照一致；5 局真实对局全部解析出 8 人、8 个 UIN→座位、每回合血量、终局棋盘、星级 1–4、海克斯和名次。单位装备主表每局 244–321 条，装备行 hero 覆盖 49%–57%；UnitData AddEquipment 作为交叉校验（20.6%–35.2%），其余明确 unit=null。

## 静态库

| 项 | 数量 | 来源 |
|---|---:|---|
| 单位 | 100（90 常规 + 6 召唤乐器 + 4 解锁） | 官方 CDN chess |
| 装备 | 173 | 官方 CDN equip |
| 海克斯 | 341 | 官方 CDN hex |
| 羁绊 | 49 | 官方 CDN race/job |
| 奖励档位 | 52 | reward_data_jcc |
| 英雄解锁 | 32 | Dataj S19 交叉校验 |
| raw_id→单位 | 434 | 星级变体映射 |

审计：[static_audit.json](<D:/deepseekh/jcc_coach/data/static_audit.json>)；expected == actual，6 个召唤乐器无技能。

## 对局

| 开局 | 名次 | 回合 | 玩家 | HP 8 人回合 | 终局 8 人 | 玩家装备 | 单位装备主表 | 行覆盖 | UnitData 交叉 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 11-20 19:06 | 3 | 31 | 8 | 27/27 | 8/8 | 607 | 318 | 54.7% | 32/149 |
| 11-20 20:54 | 3 | 37 | 8 | 31/31 | 8/8 | 493 | 244 | 49.3% | 31/120 |
| 11-23 20:02 | 1 | 38 | 8 | 33/33 | 8/8 | 576 | 321 | 56.8% | 34/150 |
| 11-23 20:43 | 4 | 38 | 8 | 24/24 | 8/8 | 467 | 264 | 54.0% | 28/136 |
| 12-01 21:47 | 4 | 28 | 8 | 24/25 | 8/8 | 449 | 254 | 57.5% | 44/125 |

索引：[index.json](<D:/deepseekh/jcc_coach/data/matches/index.json>)；校验：[verify.json](<D:/deepseekh/jcc_coach/data/matches/verify.json>)。

## 关键修正

1. 星级：raw heroConfID 首位 1–4；11559/21559/31559/41559 = 瑟提 1/2/3/4★。旧解析器剥掉首位，丢星。
2. 棋盘归属：BattleIndex 是战斗槽，不是座位；owner 看实体前缀（100084→1，600071→6，138→0）。旧代码按 BattleIndex 会串位。
3. UIN→座位：AIOperationInitV2 InitAiAgent Is Not Ai:<UIN> ChairId:<N>；5 局 8/8。
4. 单位装备：InGameEquipInfos 第 17 字段是 heroConfID，主表直接按物品→英雄；UnitData AddEquipment <entity> <item> 用棋盘/show body/create/buy 做时间感知配对，作为 cross-check。

## 装备层级

- 玩家装备栏/拾取：InGameEquipInfos 449–607 条/局，按 UIN→座位。
- 商店候选：InGameEquipStoreReward 14–16 条/局。
- 英雄装备槽/绑定：TAC_HeroPromotionEquipment 204 条/局，HeroBindEquip 5–15 条/局。
- 单位装备主表：InGameEquipInfos 每局 244–321 条 unit→item；带 heroConfID 的行占 49%–57%，其余是背包/未装备，unit=null。
- 交叉校验：UnitData AddEquipment 120–151 条唯一/局；entity→hero 20.6%–35.2%，未映射的 bench/装备实体不强行归因。

## 限制

- 当前日志被游戏独占：只在文件滚动/关闭后可读，不承诺游戏内 0 秒。
- 1/2 名日志未给最终名次，只标存活/待定。
- 单位 18573 缺名字，保留原始 ID。
- 内存/注入/FBAU 解密均不做。

## 复现

    python static_data/fetch_official.py
    python static_data/build_static.py
    python static_data/audit.py
    python logparse/extract.py --date 2026_11_20
    python logparse/extract.py --date 2026_11_23
    python logparse/extract.py --date 2026_12_01
    python logparse/build_index.py
    python logparse/verify.py
    python -m unittest discover -s tests -v
