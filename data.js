window.DASHBOARD_DATA = {
  "generated_at": "2026-12-02",
  "project": {
    "id": "jcc-coach",
    "name": "金铲铲陪练",
    "stage": "comp-spec-v0",
    "repo": "https://github.com/yezhuangzhuang/jcc-coach",
    "updated": "2026-12-02",
    "owner": "lead"
  },
  "stage": "comp-spec-v0",
  "cycle": {
    "id": "2026-W53",
    "start": "2026-12-02",
    "end": "2027-01-03",
    "outcome": "定义阵容码与评分口径"
  },
  "headline": "W53 阵容码与评分口径 v0 已定；W54 从 5 局提取 40 条真阵容码。",
  "ring": {
    "value": 33,
    "label": "M2 阵容码"
  },
  "health": {
    "label": "M1 数据层完成 · M2 口径已定"
  },
  "stats": {
    "done": 17,
    "total": 36,
    "wip": 0,
    "blocked": 0,
    "evidence": 100
  },
  "requirements": [
    {
      "id": "1",
      "name": "真实静态数据",
      "progress": 100,
      "achieved": "100 单位 / 173 装备 / 341 海克斯 / 49 羁绊；审计通过；每日刷新/版本 diff/原子替换/查询 API 已完成。",
      "tone": "good"
    },
    {
      "id": "2",
      "name": "每局真实对局",
      "progress": 90,
      "achieved": "5 局；8 人；星级/HP/棋盘/装备主表；watcher 10 分钟轮询；match DB + 查询 API 已通。缺口：更多实战样本、装备全量。",
      "tone": "good"
    },
    {
      "id": "3",
      "name": "8 人阵容码 + 实时评分",
      "progress": 20,
      "achieved": "口径 v0 已定：comp_key / comp_code / comp_family；8 人相对评分公式；置信度规则。缺口：5 局 40 人提取、评分验证。",
      "tone": "amber"
    },
    {
      "id": "4",
      "name": "全库问答",
      "progress": 0,
      "achieved": "未开始。检索、引用、拒答、评测都未做。",
      "tone": "gray"
    },
    {
      "id": "5",
      "name": "局内决策（第二大脑）",
      "progress": 0,
      "achieved": "未开始。接口、事件流、边界都未定。",
      "tone": "gray"
    }
  ],
  "attention": [
    {
      "tone": "good",
      "title": "M0 项目治理已完成",
      "body": "仓库/看板/STATUS/CI/第一次周复盘都完成；你现在看到的这页就是结果。"
    },
    {
      "tone": "warn",
      "title": "需求 3/4/5 还是 0",
      "body": "阵容码、问答、局内决策都没开始；不要被 M0 100% 误导。"
    },
    {
      "tone": "good",
      "title": "LOG-101 watcher 已通",
      "body": "6 个可读日期、0 错误；默认 10 分钟轮询 + 30 秒稳定窗口；第二次运行 0 处理，幂等通过；对局仍是 5 局，没有重复。"
    },
    {
      "tone": "good",
      "title": "W53 阵容码口径已定",
      "body": "comp_key / comp_code / comp_family 三层；8 人相对评分公式；最终名次不进公式，避免结果反推。"
    },
    {
      "tone": "warn",
      "title": "还没有 40 条真阵容码",
      "body": "口径只是纸面；W54 COMP-102 才从 5 局提取 40 人，先看 unknown 比例和 comp_code 可读性。"
    },
    {
      "tone": "good",
      "title": "下一步只有一个",
      "body": "W54 只做 COMP-102：5 局 × 8 人提取阵容码；先不写完整评分。"
    }
  ],
  "milestones": [
    {
      "id": "M0",
      "title": "Project OS",
      "target": "2026-12-06",
      "status": "Done",
      "progress": 100
    },
    {
      "id": "M1",
      "title": "Data Layer v1",
      "target": "2026-12-13",
      "status": "Done",
      "progress": 78
    },
    {
      "id": "M2",
      "title": "Comp DB v1",
      "target": "2026-12-20",
      "status": "In Progress",
      "progress": 25
    },
    {
      "id": "M3",
      "title": "Q&A v1",
      "target": "2026-12-27",
      "status": "Backlog",
      "progress": 0
    },
    {
      "id": "M4",
      "title": "Decision v1",
      "target": "2027-01-10",
      "status": "Backlog",
      "progress": 0
    },
    {
      "id": "M5",
      "title": "Product v1",
      "target": "2027-01-24",
      "status": "Backlog",
      "progress": 0
    }
  ],
  "current": [
    {
      "id": "E3",
      "title": "阵容码库 v1",
      "status": "In Progress",
      "owner": "lead"
    },
    {
      "id": "COMP-101",
      "title": "定义阵容码与评分口径",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "DEC-001",
      "title": "阵容码定义/评分口径",
      "status": "Backlog",
      "owner": "lead"
    },
    {
      "id": "DEC-002",
      "title": "装备 hero 字段语义",
      "status": "Backlog",
      "owner": "lead"
    },
    {
      "id": "DEC-005",
      "title": "日志独占的采集触发",
      "status": "Backlog",
      "owner": "lead"
    }
  ],
  "ready": [
    {
      "id": "COMP-102",
      "title": "从 5 局提取 8 人阵容码",
      "status": "Ready",
      "owner": "lead"
    }
  ],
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
      "items": 607,
      "unit_items": 318,
      "line_coverage": 0.547
    },
    {
      "when": "11-23 20:43",
      "rank": 4,
      "turns": 38,
      "items": 467,
      "unit_items": 264,
      "line_coverage": 0.54
    },
    {
      "when": "11-20 20:54",
      "rank": 3,
      "turns": 37,
      "items": 493,
      "unit_items": 244,
      "line_coverage": 0.493
    },
    {
      "when": "11-23 20:02",
      "rank": 1,
      "turns": 38,
      "items": 576,
      "unit_items": 321,
      "line_coverage": 0.568
    },
    {
      "when": "12-01 21:47",
      "rank": 4,
      "turns": 28,
      "items": 449,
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
      "title": "定义阵容码与评分口径"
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
  ],
  "audit_ok": true,
  "expected": {
    "units": 100,
    "items": 173,
    "augments": 341,
    "traits": 49
  }
};
