---
name: creative-skills
version: 1.0.0
author: wanglin1111111
license: MIT
description: |
  创意设计技能集合，包含设计辅助和创意生成两大模块。设计辅助工具提供设计建议与配色生成、布局优化与趋势分析；创意生成引擎提供头脑风暴与思维导图、跨界联想与趋势洞察。
---

# Creative Skills - 创意设计技能集合

## 概述

创意设计技能集合，包含设计辅助和创意生成两大模块。

## 包含技能

### design-assistant - 设计辅助工具
- 设计建议与配色生成
- 布局优化与趋势分析
- API 文档与最佳实践

### idea-generation - 创意生成引擎
- 头脑风暴与思维导图
- 跨界联想与趋势洞察
- API 文档与最佳实践

## 技术栈

- Node.js
- JavaScript/TypeScript

## 使用方式

```bash
# 安装依赖
npm install

# 运行设计辅助
node skills/design-assistant/src/index.js

# 运行创意生成
node skills/idea-generation/src/index.js
```

## 文件结构

```
creative-skills/
├── README.md
├── skills/
│   ├── design-assistant/
│   │   ├── src/
│   │   ├── docs/
│   │   └── examples/
│   └── idea-generation/
│       ├── src/
│       ├── docs/
│       └── examples/
└── SKILL.md
```

## 许可证

MIT License
