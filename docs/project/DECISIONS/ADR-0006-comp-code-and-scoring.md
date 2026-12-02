# ADR-0006：阵容码与 8 人对战数据库口径 v0

- 状态：Accepted
- 日期：2026-12-02
- 关联：COMP-101

## 背景

需求 3 要“每局收录 8 人阵容码，建个人对战场数据库”。不是每局给 8 个人打主观分；强度应从样本聚合。没有公开全服统计，只有本地日志和静态库；如果直接用最终名次，会把结果当原因。

## 决策

采用三层 comp 标识（comp_key / comp_code / comp_family）和 8 人入库表。

- comp_code = 主羁绊/副羁绊-核心单位
- comp_key = sha1(版本|主/副羁绊|核心单位|核心五人)[:12]
- 每局存 8 行：玩家、名次、rank_status、comp、棋盘、装备、海克斯
- 强度按 patch + comp_key 聚合：games/top4/win/avg_place/rank_coverage
- 最终名次只作为聚合结果，不作为采集时的输入
- 置信度分 high/medium/low；低置信度不做强度结论

详细规则：docs/project/COMP.md。

## 后果

- COMP-102 先做 5 局 40 人提取，验证 unknown 比例和 comp_code 可读性。
- COMP-103 再做聚合统计和 10 条人工抽样。
- v0 不处理纹章加羁绊；带纹章降置信度，避免编造。
