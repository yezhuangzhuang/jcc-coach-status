window.DASHBOARD_DATA = {
  "generated_at": "2026-12-02",
  "project": {
    "id": "jcc-coach",
    "name": "金铲铲陪练",
    "stage": "comp-stats-partial",
    "repo": "https://github.com/yezhuangzhuang/jcc-coach",
    "updated": "2026-12-02",
    "owner": "lead"
  },
  "stage": "comp-stats-partial",
  "cycle": {
    "id": "2026-W55",
    "start": "2026-12-02",
    "end": "2027-01-17",
    "outcome": "补 8 个缺失名次 + 阵容评分验证"
  },
  "focus": {
    "rid": "R3",
    "requirement": "8 人对战数据库 + 阵容强度",
    "week": "2026-W55",
    "milestone": "M2",
    "task": "COMP-103",
    "task_title": "8 人阵容强度统计 + 验证",
    "status": "Blocked",
    "reason": "12 局里有 17 条 survivor 名次没拿到；新客户端截图局还有真人/AI 混排，不能把 AI 当真人对手。",
    "next": "先修新客户端自动采集和真人/AI 标记；再用完整日志补名次，回放只做当前版本临时补数。",
    "progress": 60
  },
  "requirements": [
    {
      "id": "R1",
      "name": "真实静态数据",
      "progress": 100,
      "status": "完成",
      "tone": "good",
      "milestone": "M1",
      "cycle": "W51",
      "now": "100 单位 / 173 装备 / 341 海克斯 / 49 羁绊；审计通过；每日刷新 + API 已通。",
      "gap": "无当前缺口；后续只做版本维护。"
    },
    {
      "id": "R2",
      "name": "每局真实对局",
      "progress": 80,
      "status": "基本可用",
      "tone": "amber",
      "milestone": "M1",
      "cycle": "W52",
      "now": "12 局 96 条；watcher + match DB/API；名次覆盖 79/96（82%）；装备行覆盖约 53%。",
      "gap": "8 个 survivor 名次、装备全量、更多实战样本；不是 100%。"
    },
    {
      "id": "R3",
      "name": "8 人对战数据库 + 阵容强度",
      "progress": 60,
      "status": "Blocked",
      "tone": "bad",
      "milestone": "M2",
      "cycle": "W55",
      "now": "12 局 96 条 8 人阵容码；unknown=0；全部带 patch；79/96 有最终名次；真人 73、AI 23。",
      "gap": "17 条 survivor 名次缺失；新客户端自动采集还没接上。"
    },
    {
      "id": "R4",
      "name": "全库问答",
      "progress": 0,
      "status": "未开始",
      "tone": "gray",
      "milestone": "M3",
      "cycle": "—",
      "now": "未开始；等 R1/R2/R3 数据稳定。",
      "gap": "检索、引用、拒答、评测都未做。"
    },
    {
      "id": "R5",
      "name": "局内决策（第二大脑）",
      "progress": 0,
      "status": "未开始",
      "tone": "gray",
      "milestone": "M4",
      "cycle": "—",
      "now": "未开始；先定接口与边界。",
      "gap": "不做自动操作/注入；接口、事件流未定。"
    }
  ],
  "timeline": [
    {
      "week": "W49",
      "rid": "R0",
      "label": "项目治理",
      "status": "Done"
    },
    {
      "week": "W50",
      "rid": "R2",
      "label": "全量 watcher",
      "status": "Done"
    },
    {
      "week": "W51",
      "rid": "R1",
      "label": "每日刷新",
      "status": "Done"
    },
    {
      "week": "W52",
      "rid": "R2",
      "label": "对局库/API",
      "status": "Done"
    },
    {
      "week": "W53",
      "rid": "R3",
      "label": "阵容码口径",
      "status": "Done"
    },
    {
      "week": "W54",
      "rid": "R3",
      "label": "40 条阵容码",
      "status": "Done"
    },
    {
      "week": "W55",
      "rid": "R3",
      "label": "补名次+强度",
      "status": "Blocked"
    },
    {
      "week": "W56",
      "rid": "R3",
      "label": "完整回放",
      "status": "Next"
    },
    {
      "week": "W57",
      "rid": "R4",
      "label": "问答",
      "status": "Backlog"
    },
    {
      "week": "W58",
      "rid": "R5",
      "label": "决策",
      "status": "Backlog"
    }
  ],
  "milestones": [
    {
      "id": "M0",
      "title": "Project OS",
      "target": "2026-12-06",
      "status": "Done",
      "outcome": "仓库/看板/STATUS/CI/第一次复盘"
    },
    {
      "id": "M1",
      "title": "Data Layer v1",
      "target": "2026-12-13",
      "status": "Done",
      "outcome": "每日刷新 + 全量对局 watcher + 数据 API"
    },
    {
      "id": "M2",
      "title": "Comp DB v1",
      "target": "2026-12-20",
      "status": "In Progress",
      "outcome": "8 人对战数据库 + 阵容强度统计 + 验证"
    },
    {
      "id": "M3",
      "title": "Q&A v1",
      "target": "2026-12-27",
      "status": "Backlog",
      "outcome": "全库问答 + 引用 + 拒答 + 评测"
    },
    {
      "id": "M4",
      "title": "Decision v1",
      "target": "2027-01-10",
      "status": "Backlog",
      "outcome": "可插拔局内决策接口 + 回放"
    },
    {
      "id": "M5",
      "title": "Product v1",
      "target": "2027-01-24",
      "status": "Backlog",
      "outcome": "日常入口 + 反馈闭环"
    }
  ],
  "stats": {
    "done": 19,
    "total": 37,
    "wip": 0,
    "blocked": 1,
    "evidence": 100,
    "rank_known": 79,
    "rank_total": 96,
    "equip_coverage": 53
  },
  "static": [
    {
      "label": "单位",
      "value": 100
    },
    {
      "label": "装备",
      "value": 173
    },
    {
      "label": "海克斯",
      "value": 341
    },
    {
      "label": "羁绊",
      "value": 49
    },
    {
      "label": "解锁",
      "value": 32
    }
  ],
  "matches": [
    {
      "when": "12-03 19:47",
      "rank": 2,
      "turns": 31,
      "unit_items": 247,
      "line_coverage": 0.526
    },
    {
      "when": "12-03 15:58",
      "rank": 1,
      "turns": 40,
      "unit_items": 194,
      "line_coverage": 0.452
    },
    {
      "when": "12-03 17:21",
      "rank": 2,
      "turns": 37,
      "unit_items": 298,
      "line_coverage": 0.575
    },
    {
      "when": "12-03 20:20",
      "rank": 6,
      "turns": 33,
      "unit_items": 329,
      "line_coverage": 0.589
    },
    {
      "when": "12-03 22:04",
      "rank": 4,
      "turns": 28,
      "unit_items": 230,
      "line_coverage": 0.477
    },
    {
      "when": "12-03 16:39",
      "rank": 2,
      "turns": 40,
      "unit_items": 312,
      "line_coverage": 0.519
    },
    {
      "when": "12-03 21:27",
      "rank": 3,
      "turns": 34,
      "unit_items": 287,
      "line_coverage": 0.539
    },
    {
      "when": "12-03 15:20",
      "rank": 1,
      "turns": 37,
      "unit_items": 233,
      "line_coverage": 0.495
    },
    {
      "when": "12-03 19:12",
      "rank": 3,
      "turns": 33,
      "unit_items": 287,
      "line_coverage": 0.522
    },
    {
      "when": "12-03 20:56",
      "rank": 5,
      "turns": 28,
      "unit_items": 253,
      "line_coverage": 0.532
    },
    {
      "when": "12-03 18:36",
      "rank": 4,
      "turns": 33,
      "unit_items": 389,
      "line_coverage": 0.59
    },
    {
      "when": "12-03 18:00",
      "rank": 1,
      "turns": 34,
      "unit_items": 262,
      "line_coverage": 0.504
    }
  ],
  "risks": [
    {
      "id": "R1",
      "title": "InGameEquipInfos 的 hero 字段是实际装备还是候选，语义未证实",
      "level": "高",
      "prob": "高",
      "impact": "高",
      "mitigation": "主表标 medium-high；UnitData 交叉；DEC-002 专项验证"
    },
    {
      "id": "R2",
      "title": "游戏运行中日志被独占；采集只能等关闭/滚动，不能保证即时",
      "level": "高",
      "prob": "中",
      "impact": "高",
      "mitigation": "watcher 默认 10 分钟轮询 + 30 秒稳定窗口；关闭后自动补采；不承诺 0 秒"
    },
    {
      "id": "R3",
      "title": "官方 CDN 版本漂移/字段变",
      "level": "高",
      "prob": "中",
      "impact": "高",
      "mitigation": "manifest + sha；每日 fetch；diff 后原子替换"
    },
    {
      "id": "R4",
      "title": "阵容码定义和评分没有真值",
      "level": "高",
      "prob": "高",
      "impact": "高",
      "mitigation": "先写 DEC-001；小样本人工验证；不宣称强度"
    }
  ],
  "decisions": [
    {
      "id": "COMP-101",
      "title": "定义阵容码与 8 人收录口径"
    },
    {
      "id": "DEC-102",
      "title": "决策边界与安全"
    },
    {
      "id": "DEC-001",
      "title": "阵容码定义/评分口径"
    },
    {
      "id": "DEC-002",
      "title": "装备 hero 字段语义"
    },
    {
      "id": "DEC-003",
      "title": "问答模型/范围/拒答"
    },
    {
      "id": "DEC-004",
      "title": "局内决策接口/是否自动操作"
    },
    {
      "id": "DEC-005",
      "title": "日志独占的采集触发"
    },
    {
      "id": "DEC-006",
      "title": "产品形态/实时边界"
    }
  ]
};
