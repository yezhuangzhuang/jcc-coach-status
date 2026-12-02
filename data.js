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
    "reason": "3 个 partial 局在我死亡时客户端就结束，survivor 的最终名次没有写进调试日志；完整局能拿到全 8 人。",
    "next": "打开一局完整回放，解析 FrameSyncReplayData；拿到 8 人名次后再算 top4/win/avg_place。",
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
      "now": "5 局 8 人；watcher + match DB/API；名次覆盖 32/40（80%）；装备行覆盖约 54%。",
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
      "now": "5 局 40 条 8 人阵容码；unknown=0；全部带 patch；32/40 有最终名次。",
      "gap": "3 个 partial 局缺 8 个 survivor 名次；完整回放/记录还没接上。"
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
    "rank_known": 32,
    "rank_total": 40,
    "equip_coverage": 54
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
      "when": "11-20 19:06",
      "rank": 3,
      "turns": 31,
      "unit_items": 318,
      "line_coverage": 0.547
    },
    {
      "when": "11-23 20:43",
      "rank": 4,
      "turns": 38,
      "unit_items": 264,
      "line_coverage": 0.54
    },
    {
      "when": "11-20 20:54",
      "rank": 3,
      "turns": 37,
      "unit_items": 244,
      "line_coverage": 0.493
    },
    {
      "when": "11-23 20:02",
      "rank": 1,
      "turns": 38,
      "unit_items": 321,
      "line_coverage": 0.568
    },
    {
      "when": "12-01 21:47",
      "rank": 4,
      "turns": 28,
      "unit_items": 254,
      "line_coverage": 0.575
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
