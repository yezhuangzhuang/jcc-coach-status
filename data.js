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
  "headline": "W55 找到 BroadcastUserOut 全局限名次；完整局可拿全 8 人，partial 局因客户端提前结束仍缺 8 条。",
  "ring": {
    "value": 67,
    "label": "M2 阵容码"
  },
  "health": {
    "label": "M1 数据层完成 · M2 部分阻塞"
  },
  "stats": {
    "done": 19,
    "total": 37,
    "wip": 0,
    "blocked": 1,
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
      "progress": 80,
      "achieved": "采集链路 100% + 名次覆盖 80% + 装备行覆盖约 54%，加权约 80%。5 局 8 人、watcher、match DB/API 已通；缺 8 个 survivor 名次、装备全量、更多样本。",
      "tone": "amber"
    },
    {
      "id": "3",
      "name": "8 人对战数据库 + 阵容强度",
      "progress": 60,
      "achieved": "5 局 40 条 8 人阵容码；unknown=0；全部带 patch；已知名次 32/40。目标不是每局给 8 人打分，而是按 comp 聚合强度。缺口：8 个 survivor 名次。",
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
      "title": "需求 4/5 还是 0",
      "body": "问答、局内决策没开始；需求 3 已有 40 条 8 人阵容码，但完整强度被 8 个名次卡住。"
    },
    {
      "tone": "good",
      "title": "LOG-101 watcher 已通",
      "body": "6 个可读日期、0 错误；默认 10 分钟轮询 + 30 秒稳定窗口；第二次运行 0 处理，幂等通过；对局仍是 5 局，没有重复。"
    },
    {
      "tone": "good",
      "title": "W54 40 条阵容码已入库",
      "body": "5 局 × 8 人；unknown=0；全部带 patch s19-19.19.1；API 可查。"
    },
    {
      "tone": "bad",
      "title": "W55 被名次卡住",
      "body": "完整局能从 BroadcastUserOut 拿到 8 人名次；3 个 partial 局在我死亡时客户端就结束，survivor 广播没写进日志。不用血量猜。"
    },
    {
      "tone": "good",
      "title": "下一步只有一个",
      "body": "W56 先解决名次来源：打一局完整到结束，确认是否有全 8 人名次。"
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
      "progress": 80
    },
    {
      "id": "M2",
      "title": "Comp DB v1",
      "target": "2026-12-20",
      "status": "In Progress",
      "progress": 50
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
      "title": "8 人对战数据库 + 阵容强度",
      "status": "In Progress",
      "owner": "lead"
    },
    {
      "id": "COMP-103",
      "title": "8 人阵容强度统计 + 验证",
      "status": "Blocked",
      "owner": "lead"
    }
  ],
  "ready": [],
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
  ],
  "audit_ok": true,
  "expected": {
    "units": 100,
    "items": 173,
    "augments": 341,
    "traits": 49
  }
};
