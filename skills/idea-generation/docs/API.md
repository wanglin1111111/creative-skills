# API 文档

## 概述

创意生成技能提供四个核心API方法，用于激发创意和洞察趋势。

## 目录

- [IdeaGenerator](#ideagenerator)
- [brainstorm](#brainstorm)
- [mindMap](#mindmap)
- [crossConnect](#crossconnect)
- [trendInsight](#trendinsight)

---

## IdeaGenerator

主类，用于初始化创意生成器。

### 构造函数

```javascript
const generator = new IdeaGenerator(options);
```

#### 参数

| 参数 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| options.language | string | 'zh-CN' | 语言设置 |
| options.maxIdeas | number | 50 | 最大创意数量 |

---

## brainstorm

生成创意想法列表。

### 语法

```javascript
await generator.brainstorm(topic, options);
```

### 参数

| 参数 | 类型 | 必需 | 描述 |
|------|------|------|------|
| topic | string | 是 | 头脑风暴主题 |
| options.technique | string | 否 | 技术方法：'free-association', '6-3-5', 'scamper', 'reverse-thinking' |
| options.count | number | 否 | 创意数量（默认50） |
| options.context | string | 否 | 额外上下文信息 |

### 返回值

```javascript
{
  topic: string,
  technique: string,
  ideas: [
    {
      id: number,
      content: string,
      category: string,
      score: number
    }
  ],
  metadata: {
    generatedAt: string,
    count: number
  }
}
```

### 示例

```javascript
const result = await generator.brainstorm('新产品创意', {
  technique: 'scamper',
  count: 20
});
```

---

## mindMap

生成思维导图结构。

### 语法

```javascript
await generator.mindMap(topic, options);
```

### 参数

| 参数 | 类型 | 必需 | 描述 |
|------|------|------|------|
| topic | string | 是 | 思维导图主题 |
| options.depth | number | 否 | 层级深度（默认3） |
| options.branches | number | 否 | 每层分支数（默认5） |
| options.context | string | 否 | 额外上下文信息 |

### 返回值

```javascript
{
  topic: string,
  structure: {
    id: string,
    text: string,
    children: [...]
  },
  metadata: {
    generatedAt: string,
    depth: number,
    totalNodes: number
  }
}
```

### 示例

```javascript
const result = await generator.mindMap('市场营销策略', {
  depth: 4,
  branches: 6
});
```

---

## crossConnect

跨界联想，连接两个不同领域。

### 语法

```javascript
await generator.crossConnect(domain1, domain2, options);
```

### 参数

| 参数 | 类型 | 必需 | 描述 |
|------|------|------|------|
| domain1 | string | 是 | 第一个领域 |
| domain2 | string | 是 | 第二个领域 |
| options.method | string | 否 | 联想方法：'analogy', 'random-word', 'forced-connection' |
| options.count | number | 否 | 联想结果数量（默认10） |
| options.context | string | 否 | 额外上下文信息 |

### 返回值

```javascript
{
  domains: [string, string],
  method: string,
  connections: [
    {
      id: number,
      description: string,
      elements: [string, string],
      innovation: string,
      feasibility: number
    }
  ],
  metadata: {
    generatedAt: string,
    count: number
  }
}
```

### 示例

```javascript
const result = await generator.crossConnect('音乐', '绘画', {
  method: 'analogy',
  count: 15
});
```

---

## trendInsight

分析趋势并预测未来方向。

### 语法

```javascript
await generator.trendInsight(topic, options);
```

### 参数

| 参数 | 类型 | 必需 | 描述 |
|------|------|------|------|
| topic | string | 是 | 趋势分析主题 |
| options.timeframe | string | 否 | 时间范围：'1year', '3years', '5years' |
| options.depth | string | 否 | 分析深度：'basic', 'comprehensive', 'deep' |
| options.context | string | 否 | 额外上下文信息 |

### 返回值

```javascript
{
  topic: string,
  timeframe: string,
  currentTrends: [
    {
      trend: string,
      momentum: 'rising' | 'emerging' | 'stable',
      impact: 'high' | 'medium' | 'low',
      evidence: string[]
    }
  ],
  predictions: [
    {
      prediction: string,
      confidence: number,
      timeline: string,
      keyFactors: string[]
    }
  ],
  opportunities: [
    {
      opportunity: string,
      potential: 'high' | 'medium' | 'low',
      requirements: string[],
      risks: string[]
    }
  ],
  metadata: {
    generatedAt: string,
    depth: string,
    dataPoints: number
  }
}
```

### 示例

```javascript
const result = await generator.trendInsight('人工智能', {
  timeframe: '3years',
  depth: 'comprehensive'
});
```

---

## 错误处理

所有方法都返回Promise，建议使用try-catch处理错误：

```javascript
try {
  const result = await generator.brainstorm('主题');
} catch (error) {
  console.error('生成失败:', error.message);
}
```

## 版本

当前版本：v1.0.0