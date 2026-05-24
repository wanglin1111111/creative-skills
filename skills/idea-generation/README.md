# 创意生成技能 (Idea Generation Skill)

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

**激发创意的专业工具，帮助用户突破思维局限，产生新颖想法**

[English](#english) | [中文](#中文)

</div>

---

## 中文

### 📖 项目简介

创意生成技能是一个强大的AI驱动工具，旨在帮助用户打破思维定式，激发创新灵感。通过多种创意技术和方法论，为产品设计、营销策划、艺术创作等领域提供系统化的创意支持。

### ✨ 核心功能

| 功能 | 描述 | 应用场景 |
|------|------|----------|
| 🧠 **头脑风暴引导** | 结构化的创意发散流程 | 产品设计、营销策划 |
| 🗺️ **思维导图生成** | 可视化的思维结构展示 | 方案梳理、知识整理 |
| 🔗 **跨界联想激发** | 跨领域概念连接与创新 | 创新设计、问题解决 |
| 📊 **趋势洞察分析** | 基于数据的趋势预测 | 战略规划、市场分析 |

### 🚀 快速开始

#### 安装

```bash
# 克隆仓库
git clone https://github.com/your-username/idea-generation-skill.git

# 进入项目目录
cd idea-generation-skill

# 安装依赖
npm install
```

#### 使用方法

```javascript
const IdeaGenerator = require('./src/index');

// 初始化
const generator = new IdeaGenerator();

// 头脑风暴
const ideas = await generator.brainstorm('新产品创意');
console.log(ideas);

// 生成思维导图
const mindMap = await generator.mindMap('市场营销策略');
console.log(mindMap);

// 跨界联想
const connections = await generator.crossConnect('音乐', '绘画');
console.log(connections);

// 趋势洞察
const trends = await generator.trendInsight('人工智能');
console.log(trends);
```

### 📚 详细文档

- [API文档](./docs/API.md)
- [使用示例](./examples/)
- [最佳实践](./docs/BEST_PRACTICES.md)

### 🛠️ 工具列表

#### 1. `brainstorm` - 头脑风暴
激发大量创意想法，支持多种头脑风暴技术：
- 自由联想
- 6-3-5法
- SCAMPER法
- 逆向思维

#### 2. `mind-map` - 思维导图
生成结构化的思维导图，支持：
- 层级展开
- 关联分析
- 主题聚类

#### 3. `cross-connect` - 跨界联想
连接不同领域的概念，产生创新想法：
- 随机词汇法
- 类比法
- 强制关联

#### 4. `trend-insight` - 趋势洞察
分析当前趋势并预测未来方向：
- 数据驱动分析
- 模式识别
- 趋势预测

### 💡 使用场景

#### 产品设计创新
```
为新产品进行头脑风暴
→ 生成50+创意想法
→ 筛选出TOP 10可行方案
→ 生成详细的实施路径
```

#### 营销策划构思
```
生成营销主题的思维导图
→ 多维度展开策略
→ 跨界联想寻找灵感
→ 形成完整营销方案
```

#### 艺术创作灵感
```
把音乐和绘画进行跨界联想
→ 发现新的艺术表达方式
→ 生成创作建议
→ 提供具体实施方法
```

#### 问题解决方案
```
分析当前问题的趋势
→ 识别关键影响因素
→ 生成创新解决方案
→ 评估方案可行性
```

### 📁 项目结构

```
idea-generation-skill/
├── src/
│   ├── index.js          # 主入口
│   ├── brainstorm.js     # 头脑风暴模块
│   ├── mindmap.js        # 思维导图模块
│   ├── crossconnect.js   # 跨界联想模块
│   └── trendinsight.js   # 趋势洞察模块
├── docs/
│   ├── API.md            # API文档
│   └── BEST_PRACTICES.md # 最佳实践
├── examples/
│   ├── basic.js          # 基础示例
│   └── advanced.js       # 高级示例
├── tests/
│   └── index.test.js     # 测试文件
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

### 🤝 贡献指南

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 📝 更新日志

#### v1.0.0 (2026-05-02)
- ✨ 初始版本发布
- ✨ 实现四大核心功能
- ✨ 完整的API文档
- ✨ 丰富的使用示例

### 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

### 🙏 致谢

感谢所有为创意生成技能做出贡献的开发者和用户！

---

## English

### 📖 Introduction

The Idea Generation Skill is a powerful AI-driven tool designed to help users break through mental blocks and spark innovative ideas. Through various creative techniques and methodologies, it provides systematic creative support for product design, marketing planning, artistic creation, and more.

### ✨ Core Features

| Feature | Description | Use Cases |
|---------|-------------|-----------|
| 🧠 **Brainstorming** | Structured creative divergence process | Product design, Marketing planning |
| 🗺️ **Mind Map Generation** | Visualized thought structure | Solution organization, Knowledge management |
| 🔗 **Cross-Domain Connection** | Cross-field concept connection | Innovation design, Problem solving |
| 📊 **Trend Insight** | Data-driven trend prediction | Strategic planning, Market analysis |

### 🚀 Quick Start

#### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/idea-generation-skill.git

# Navigate to project directory
cd idea-generation-skill

# Install dependencies
npm install
```

#### Usage

```javascript
const IdeaGenerator = require('./src/index');

// Initialize
const generator = new IdeaGenerator();

// Brainstorm
const ideas = await generator.brainstorm('new product ideas');
console.log(ideas);

// Generate mind map
const mindMap = await generator.mindMap('marketing strategy');
console.log(mindMap);

// Cross-domain connection
const connections = await generator.crossConnect('music', 'painting');
console.log(connections);

// Trend insight
const trends = await generator.trendInsight('artificial intelligence');
console.log(trends);
```

### 📚 Documentation

- [API Documentation](./docs/API.md)
- [Examples](./examples/)
- [Best Practices](./docs/BEST_PRACTICES.md)

### 🛠️ Tools

#### 1. `brainstorm` - Brainstorming
Generate numerous creative ideas with various techniques:
- Free association
- 6-3-5 method
- SCAMPER method
- Reverse thinking

#### 2. `mind-map` - Mind Mapping
Generate structured mind maps with support for:
- Hierarchical expansion
- Association analysis
- Topic clustering

#### 3. `cross-connect` - Cross-Domain Connection
Connect concepts from different fields to generate innovative ideas:
- Random word method
- Analogy method
- Forced connection

#### 4. `trend-insight` - Trend Insight
Analyze current trends and predict future directions:
- Data-driven analysis
- Pattern recognition
- Trend prediction

### 💡 Use Cases

#### Product Design Innovation
```
Brainstorm for new products
→ Generate 50+ creative ideas
→ Filter TOP 10 feasible solutions
→ Generate detailed implementation paths
```

#### Marketing Planning
```
Generate mind map for marketing themes
→ Multi-dimensional strategy expansion
→ Cross-domain inspiration
→ Form complete marketing plan
```

#### Artistic Creation
```
Cross-connect music and painting
→ Discover new artistic expressions
→ Generate creative suggestions
→ Provide specific implementation methods
```

#### Problem Solving
```
Analyze current problem trends
→ Identify key influencing factors
→ Generate innovative solutions
→ Evaluate solution feasibility
```

### 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 📝 Changelog

#### v1.0.0 (2026-05-02)
- ✨ Initial release
- ✨ Four core features implemented
- ✨ Complete API documentation
- ✨ Rich usage examples

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 🙏 Acknowledgments

Thanks to all developers and users who contributed to the Idea Generation Skill!

---

<div align="center">

**[⬆ 返回顶部](#创意生成技能-idea-generation-skill)**

Made with ❤️ by Clacky AI

</div>