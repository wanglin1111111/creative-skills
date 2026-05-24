# 最佳实践指南

## 目录

1. [头脑风暴最佳实践](#头脑风暴最佳实践)
2. [思维导图最佳实践](#思维导图最佳实践)
3. [跨界联想最佳实践](#跨界联想最佳实践)
4. [趋势洞察最佳实践](#趋势洞察最佳实践)
5. [通用建议](#通用建议)

---

## 头脑风暴最佳实践

### 1. 明确目标

在开始头脑风暴前，确保：
- 清晰定义问题或机会
- 设定具体的创意数量目标
- 确定评估标准

```javascript
// 好的做法
const result = await generator.brainstorm('如何提升用户体验', {
  technique: 'scamper',
  count: 30,
  context: '移动应用，目标用户18-35岁'
});

// 避免
const result = await generator.brainstorm('用户体验'); // 太模糊
```

### 2. 选择合适的技术

| 技术 | 适用场景 |
|------|----------|
| free-association | 探索性创意，初期发散 |
| 6-3-5 | 团队协作，快速迭代 |
| scamper | 产品改进，系统优化 |
| reverse-thinking | 突破思维定式，寻找创新点 |

### 3. 迭代深化

```javascript
// 第一轮：广泛发散
const broad = await generator.brainstorm(topic, { count: 50 });

// 第二轮：聚焦深入
const focused = await generator.brainstorm(
  `${topic} - ${broad.ideas[0].content}`,
  { count: 20 }
);
```

---

## 思维导图最佳实践

### 1. 控制复杂度

```javascript
// 适中复杂度
const result = await generator.mindMap('项目规划', {
  depth: 3,  // 3层深度
  branches: 5  // 每层5个分支
});

// 避免过度复杂
const tooComplex = await generator.mindMap(topic, {
  depth: 10,  // 太深
  branches: 20  // 分支太多
});
```

### 2. 分层构建

对于大型主题，建议分层构建：

```javascript
// 第一层：主要模块
const main = await generator.mindMap('产品战略', { depth: 1, branches: 5 });

// 第二层：详细展开每个模块
for (const branch of main.structure.children) {
  const detail = await generator.mindMap(branch.text, { depth: 2 });
  // 合并结果
}
```

---

## 跨界联想最佳实践

### 1. 选择合适的领域组合

**高价值组合：**
- 传统行业 + 新兴技术
- 艺术 + 科学
- 东方文化 + 西方理念
- 自然界 + 人工系统

```javascript
// 高价值组合
const result = await generator.crossConnect('中医', '人工智能', {
  method: 'analogy',
  count: 15
});
```

### 2. 提供丰富上下文

```javascript
const result = await generator.crossConnect('音乐', '建筑设计', {
  method: 'analogy',
  context: '考虑节奏、韵律、空间感、情感表达等维度'
});
```

---

## 趋势洞察最佳实践

### 1. 多时间维度分析

```javascript
// 短期趋势
const shortTerm = await generator.trendInsight('AI教育', {
  timeframe: '1year',
  depth: 'comprehensive'
});

// 中长期趋势
const longTerm = await generator.trendInsight('AI教育', {
  timeframe: '5years',
  depth: 'deep'
});
```

### 2. 结合定量和定性分析

```javascript
const result = await generator.trendInsight('新能源汽车', {
  timeframe: '3years',
  depth: 'comprehensive',
  context: '考虑政策、技术、市场、用户行为等多个维度'
});
```

---

## 通用建议

### 1. 组合使用多个工具

```javascript
// 完整的创意流程
async function fullCreativeProcess(topic) {
  // 1. 趋势分析
  const trends = await generator.trendInsight(topic);
  
  // 2. 基于趋势进行头脑风暴
  const ideas = await generator.brainstorm(
    `${topic} - ${trends.opportunities[0].opportunity}`
  );
  
  // 3. 构建思维导图
  const map = await generator.mindMap(ideas.ideas[0].content);
  
  // 4. 跨界联想寻找创新点
  const connections = await generator.crossConnect(
    topic,
    '其他相关领域'
  );
  
  return { trends, ideas, map, connections };
}
```

### 2. 建立创意库

```javascript
// 保存创意结果
const ideaDatabase = [];

async function generateAndSave(topic) {
  const result = await generator.brainstorm(topic);
  ideaDatabase.push({
    topic,
    result,
    timestamp: new Date()
  });
  return result;
}
```

### 3. 定期回顾和迭代

- 每周回顾生成的创意
- 标记有价值的想法
- 对高潜力创意进行深入分析
- 建立创意评估体系

### 4. 团队协作

```javascript
// 多人协作创意生成
async function teamBrainstorm(topic, teamMembers) {
  const allIdeas = [];
  
  for (const member of teamMembers) {
    const ideas = await generator.brainstorm(topic, {
      context: `${member.perspective}视角`
    });
    allIdeas.push(...ideas.ideas);
  }
  
  // 去重和排序
  return deduplicateAndRank(allIdeas);
}
```

---

## 性能优化

### 1. 并行处理

```javascript
// 并行生成多个结果
const [ideas, map, trends] = await Promise.all([
  generator.brainstorm(topic),
  generator.mindMap(topic),
  generator.trendInsight(topic)
]);
```

### 2. 缓存常用结果

```javascript
const cache = new Map();

async function cachedBrainstorm(topic) {
  if (cache.has(topic)) {
    return cache.get(topic);
  }
  const result = await generator.brainstorm(topic);
  cache.set(topic, result);
  return result;
}
```

---

## 常见问题

**Q: 生成的创意质量不高怎么办？**

A: 尝试以下方法：
1. 提供更具体的上下文
2. 使用不同的技术方法
3. 增加迭代轮次
4. 结合多个工具使用

**Q: 如何评估创意的价值？**

A: 建议从以下维度评估：
- 新颖性
- 可行性
- 影响力
- 资源需求
- 风险程度

**Q: 跨界联想效果不明显？**

A: 建议：
1. 选择差异更大的领域
2. 提供更丰富的上下文
3. 尝试不同的联想方法
4. 进行多轮联想迭代