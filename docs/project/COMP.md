# 阵容码与 8 人评分口径 v0（COMP-101）

> 状态：已定口径，未写评分代码。
> 目标：把“这局 8 个人各玩什么、强度如何”变成可复算的数据，而不是感觉。

## 1. 为什么不能只用一个字段

- 只看主羁绊：同一羁绊下可能是完全不同的两套板。
- 只看主 C：会漏掉坦度/装备/人口。
- 只看最终名次：等于拿结果反推，不能做局内评分。

所以拆成三层：

| 层 | 字段 | 用途 |
|---|---|---|
| 机器键 | comp_key | 去重、聚类、跨局统计 |
| 人话码 | comp_code | 人看的阵容名 |
| 家族 | comp_family | 粗粒度聚合，避免样本太碎 |

## 2. comp_code 结构

    comp_code = 主羁绊 / 副羁绊 - 核心单位
    comp_key  = sha1(版本|主羁绊ID|副羁绊ID|核心单位ID|核心五人ID排序)[:12]
    comp_family = 主羁绊 - 核心单位

示例：

    高能流行/舞者-吉格斯
    6 真伤/2 舞者-卡莎
    无/无-瑟提

规则：

- 主羁绊：最终棋盘上激活档位最高的羁绊；同档比单位数；再同比 ID。
- 副羁绊：激活档位第二高、且与主羁绊不同类（race/job 分开）；没有就写“无”。
- 核心单位：investment = cost*2 + star*2 + item_count*1.5 最高的单位；同分比 cost、star、unit_id。
- 召唤/乐器：不计入羁绊人数、不计入核心单位；单独留在 board 明细。
- 纹章/转职：v0 不自动加羁绊；带纹章的玩家 confidence 降一级，COMP-102 再补映射。
- 不足 5 个可识别单位：comp_code=unknown，confidence=low。

## 3. 羁绊激活

数据来源：jcc_static.db 的 units.trait_api_json / traits / trait_effects。

- 对最终棋盘每个单位取 traits，去重计数。
- 达到某个 breakpoint 才算激活；tier = 不超过该人数的最高档。
- 只统计 category=standard/unlock，排除 summon。
- 主/副羁绊都要带 tier 和人数，存进 inputs_json。

## 4. 8 人评分 v0（相对强度，不是绝对强度）

同一局、同一回合，8 人一起算。

### 4.1 分量

| 分量 | 定义 | 权重 |
|---|---|---:|
| board_pct | 棋盘战力在 8 人中的百分位 | 0.50 |
| trait_pct | 羁绊战力在 8 人中的百分位 | 0.20 |
| item_fit | (核心单位装备数 + 主坦装备数) / 6，截断到 1 | 0.15 |
| econ | 有快照时：level/10*0.6 + min(gold,50)/50*0.4；无快照=0.5 | 0.10 |
| hp | 当前血量 / 100 | 0.05 |

棋盘战力：

    unit_power = cost * (1 + 0.65*(star-1)) + item_count * 1.2
    board_power = sum(unit_power)  # 排除 summon

羁绊战力：

    trait_power = sum(tier * 3 + 1 for active traits)

主坦：tank_score = cost*1.5 + star*2 + item_count 最高的单位；与核心相同则取第二。

### 4.2 分数

    score = 100 * (
      0.50 * board_pct +
      0.20 * trait_pct +
      0.15 * item_fit +
      0.10 * econ +
      0.05 * hp
    )

分档：

- 80–100：强
- 60–79：中上
- 40–59：中下
- 0–39：弱

这个分数是“相对这 8 人”的，不是全服强度；不能拿来承诺上分。

## 5. 置信度

| 等级 | 条件 |
|---|---|
| high | 可识别单位 ≥8；核心/主坦装备齐全；有经济快照 |
| medium | 可识别单位 ≥6；装备或经济缺一项 |
| low | 单位 <6，或 comp_code=unknown，或带未映射纹章 |

低置信度不进强度结论，只进展示。

## 6. 数据模型

    comp_codes(
      comp_key, comp_version, comp_code, comp_family,
      primary_trait_id, primary_trait_name, primary_tier,
      secondary_trait_id, secondary_trait_name, secondary_tier,
      core_unit_id, core_unit_name, core_unit_star,
      signature_json, created_at
    )

    player_comp_scores(
      match_id, turn, chair, comp_key,
      board_power, trait_power, item_fit, econ, hp,
      score, band, confidence, inputs_json
    )

- 一场 8 行/回合；同一 comp_key 可被多局复用。
- 所有输入进 inputs_json，保证可复算。
- 不用最终名次做输入。

## 7. 验收（COMP-102/103 用）

- 5 局 × 8 人 = 40 条最终阵容码；unknown ≤ 10%。
- 同一 comp_key 的 comp_code 必须一致。
- 评分可复算：同一输入两次结果一致。
- 与最终名次只做 Spearman 观察，不宣称因果；n=40 只写“相关性待更多样本”。
- 人工抽 10 条，检查主/副羁绊、核心单位是否符合直觉。

## 8. 不做

- 不做“强度榜/上分保证”。
- 不做全服统计（没有公开数据）。
- 不做自动操作/实时 overlay。
- 不把玩家装备栏当作每棋子装备。
- 不猜纹章对应羁绊；v0 降低置信度。
