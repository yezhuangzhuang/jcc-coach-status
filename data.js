window.DASHBOARD_DATA = {
  "generated_at": "2026-12-02",
  "project": {
    "id": "jcc-coach",
    "name": "金铲铲陪练",
    "stage": "data-layer-v0.1",
    "repo": "https://github.com/yezhuangzhuang/jcc-coach",
    "updated": "2026-12-02",
    "owner": "lead"
  },
  "stage": "data-layer-v0.1",
  "cycle": {
    "id": "2026-W49",
    "start": "2026-12-02",
    "end": "2026-12-06",
    "outcome": "项目可观测：仓库 + 看板 + STATUS + CI + 第一次周复盘"
  },
  "headline": "M0 已完成；数据层 v0.1 可用；下一步 LOG-101 全量对局 watcher。",
  "ring": {
    "value": 100,
    "label": "M0 治理"
  },
  "health": {
    "label": "M0 完成 · 数据层 v0.1"
  },
  "stats": {
    "done": 10,
    "total": 36,
    "wip": 0,
    "blocked": 0,
    "evidence": 100
  },
  "requirements": [
    {
      "id": "1",
      "name": "真实静态数据",
      "progress": 80,
      "achieved": "100 单位 / 173 装备 / 341 海克斯 / 49 羁绊；审计通过。缺口：每日刷新、版本 diff、查询 API。",
      "tone": "amber"
    },
    {
      "id": "2",
      "name": "每局真实对局",
      "progress": 60,
      "achieved": "5 局；8 人；UIN→座位 8/8；星级/HP/棋盘/装备主表。缺口：常驻 watcher、全量对局、API。",
      "tone": "amber"
    },
    {
      "id": "3",
      "name": "8 人阵容码 + 实时评分",
      "progress": 0,
      "achieved": "未开始。先定义 comp_code、8 人比较、评分口径。",
      "tone": "gray"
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
      "title": "下一步只有一个",
      "body": "2026-W50 只做 LOG-101 全量对局 watcher；静态每日刷新排后，不抢 WIP。"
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
      "status": "Backlog",
      "progress": 33
    },
    {
      "id": "M2",
      "title": "Comp DB v1",
      "target": "2026-12-20",
      "status": "Backlog",
      "progress": 0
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
      "id": "E0",
      "title": "项目治理",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "DATA-001",
      "title": "官方静态库 v0.1",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "DATA-002",
      "title": "5 局日志解析 v0.1",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "DATA-003",
      "title": "单位装备主表 v0.1",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-001",
      "title": "初始化 git 与私有仓库",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-002",
      "title": "项目文档与 ADR 骨架",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-003",
      "title": "STATUS/BOARD 生成器",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-004",
      "title": "CI 与项目卫生门",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-005",
      "title": "第一次周复盘",
      "status": "Done",
      "owner": "lead"
    },
    {
      "id": "OPS-006",
      "title": "GitHub Issues 与 Milestones 镜像",
      "status": "Done",
      "owner": "lead"
    }
  ],
  "ready": [
    {
      "id": "DATA-101",
      "title": "静态库每日刷新 + 版本 diff",
      "status": "Ready",
      "owner": "lead"
    },
    {
      "id": "LOG-101",
      "title": "全量对局 watcher",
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
      "title": "当前日志被游戏独占，采集触发不可靠",
      "level": "高",
      "prob": "高",
      "impact": "高",
      "mitigation": "滚动/关闭后读；watcher 只处理可读文件；不承诺 0 秒"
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
