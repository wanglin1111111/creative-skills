# API 文档

## 目录

- [DesignAssistant (主类)](#designassistant)
- [DesignSuggester (设计建议)](#designsuggester)
- [PaletteGenerator (配色生成)](#palettegenerator)
- [LayoutOptimizer (布局优化)](#layoutoptimizer)
- [TrendAnalyzer (趋势分析)](#trendanalyzer)

---

## DesignAssistant

主入口类，整合所有设计辅助功能。

### 构造函数

```javascript
const assistant = new DesignAssistant(options);
```

**参数:**
- `options` (Object) - 配置选项
  - `design` (Object) - 设计建议模块配置
  - `palette` (Object) - 配色生成模块配置
  - `layout` (Object) - 布局优化模块配置
  - `trend` (Object) - 趋势分析模块配置

### 方法

#### suggestDesign(context)

提供设计建议。

**参数:**
- `context` (Object) - 设计上下文
  - `type` (string) - 设计类型: `'ui'` | `'ux'` | `'graphic'` | `'brand'` | `'space'`
  - `requirements` (Object) - 设计需求
    - `description` (string) - 需求描述
    - `priorities` (Array<string>) - 优先级列表
  - `constraints` (Object) - 设计约束
    - `time` (string) - 时间约束
    - `budget` (string) - 预算约束

**返回值:**
```javascript
{
    type: 'ui',
    suggestions: [
        {
            id: 'suggestion-1',
            principle: '一致性原则 - 保持界面元素风格统一',
            application: '建立统一的设计系统...',
            priority: 8,
            feasibility: { score: 9, level: 'high' },
            impact: { userExperience: 'high', businessValue: 'medium' }
        }
    ],
    principles: [...],
    analysis: { keywords: [...], priorities: [...] },
    timestamp: '2024-01-01T00:00:00.000Z'
}
```

---

#### generatePalette(options)

生成配色方案。

**参数:**
- `options` (Object) - 配色选项
  - `style` (string) - 风格: `'modern'` | `'classic'` | `'vibrant'` | `'minimal'`
  - `mood` (string) - 情感基调: `'professional'` | `'playful'` | `'calm'` | `'energetic'`
  - `industry` (string) - 行业: `'tech'` | `'finance'` | `'healthcare'` | `'education'` | `'retail'`
  - `count` (number) - 颜色数量 (3-7)
  - `baseColor` (string) - 基础颜色 (十六进制)
  - `accessibility` (boolean) - 是否进行无障碍检查

**返回值:**
```javascript
{
    style: 'modern',
    mood: 'professional',
    palette: {
        primary: ['#2563EB', '#3B82F6', '#60A5FA'],
        secondary: ['#10B981', '#F59E0B'],
        accent: ['#EF4444'],
        neutral: ['#1F2937', '#4B5563', '#9CA3AF', '#F3F4F6']
    },
    contrastRatios: { 'primary-1': { onWhite: 4.5, onBlack: 8.2 } },
    guidelines: {
        primary: '用于主要按钮、重要标题、品牌标识',
        combinations: [...],
        tips: [...]
    },
    accessibility: {
        wcagAACompliant: true,
        issues: [],
        recommendations: []
    },
    cssVariables: ':root { ... }',
    tailwindConfig: { theme: { extend: { colors: {...} } } }
}
```

---

#### optimizeLayout(layout)

优化布局结构。

**参数:**
- `layout` (Object) - 布局信息
  - `elements` (Array<Object>) - 布局元素
    - `id` (string) - 元素ID
    - `type` (string) - 元素类型
    - `width` (string) - 宽度
    - `height` (string) - 高度
  - `constraints` (Object) - 布局约束
  - `purpose` (string) - 布局目的

**返回值:**
```javascript
{
    original: { elements: [...], analysis: {...} },
    optimized: {
        elements: [...],
        grid: { columns: 4, rows: 3 },
        spacing: { gap: 24, margin: 16 },
        alignment: { horizontal: 'left', vertical: 'top' }
    },
    suggestions: [
        { target: 'density', action: '增加元素间距', priority: 1 }
    ],
    issues: [...],
    responsiveVariants: {
        mobile: { width: 640, columns: 1 },
        tablet: { width: 768, columns: 2 },
        desktop: { width: 1024, columns: 4 }
    },
    score: 85,
    cssCode: '/* Layout CSS */...',
    gridSystem: { columns: 12, gutter: 24 }
}
```

---

#### analyzeTrend(params)

分析设计趋势。

**参数:**
- `params` (Object) - 分析参数
  - `domain` (string) - 设计领域: `'ui'` | `'graphic'` | `'brand'` | `'space'`
  - `timeframe` (string) - 时间范围: `'quarter'` | `'year'` | `'3years'`
  - `regions` (Array<string>) - 关注地区: `['global']` | `['asia', 'europe']`
  - `includePredictions` (boolean) - 是否包含预测

**返回值:**
```javascript
{
    domain: 'ui',
    currentTrends: [
        {
            name: 'Glassmorphism 2.0',
            description: '升级版玻璃拟态设计',
            popularity: 85,
            adoption: 'high',
            status: 'current',
            recommendation: '强烈推荐采用'
        }
    ],
    emergingTrends: [
        {
            name: 'Spatial UI',
            description: '空间计算界面的设计语言',
            popularity: 45,
            potential: 'high',
            timeToMainstream: '1-2年'
        }
    ],
    predictions: {
        shortTerm: { timeframe: '6-12个月', trends: [...] },
        mediumTerm: { timeframe: '1-2年', trends: [...] },
        longTerm: { timeframe: '3-5年', trends: [...] }
    },
    colorTrends: { 2024: {...}, 2025: {...} },
    typographyTrends: { popular: [...], styles: [...] }
}
```

---

## DesignSuggester

设计建议模块，提供基于设计原则的智能建议。

### 构造函数

```javascript
const suggester = new DesignSuggester(options);
```

**参数:**
- `options` (Object)
  - `maxSuggestions` (number) - 最大建议数量，默认 5
  - `includeRationale` (boolean) - 是否包含理由，默认 true

### 方法

#### suggest(context)

生成设计建议。

---

## PaletteGenerator

配色方案生成模块，支持多种风格和无障碍检查。

### 构造函数

```javascript
const generator = new PaletteGenerator(options);
```

**参数:**
- `options` (Object)
  - `defaultCount` (number) - 默认颜色数量，默认 5
  - `maxCount` (number) - 最大颜色数量，默认 7
  - `minCount` (number) - 最小颜色数量，默认 3

### 预设风格

- `modern` - 现代风格
- `classic` - 经典风格
- `vibrant` - 活力风格
- `minimal` - 极简风格

### 情感映射

- `professional` - 专业
- `playful` - 活泼
- `calm` - 平静
- `energetic` - 充满活力

---

## LayoutOptimizer

布局优化模块，提供智能布局分析和优化建议。

### 构造函数

```javascript
const optimizer = new LayoutOptimizer(options);
```

**参数:**
- `options` (Object)
  - `gridSize` (number) - 网格大小，默认 8
  - `maxWidth` (number) - 最大宽度，默认 1200
  - `breakpoints` (Object) - 响应式断点

### 响应式断点

```javascript
{
    mobile: 640,
    tablet: 768,
    desktop: 1024,
    wide: 1280
}
```

---

## TrendAnalyzer

设计趋势分析模块，追踪和分析设计趋势。

### 构造函数

```javascript
const analyzer = new TrendAnalyzer(options);
```

**参数:**
- `options` (Object)
  - `timeframe` (string) - 默认时间范围
  - `regions` (Array<string>) - 默认地区

### 支持的设计领域

- `ui` - UI设计
- `graphic` - 平面设计
- `brand` - 品牌设计
- `space` - 空间设计

---

## 类型定义

### DesignType

```typescript
type DesignType = 'ui' | 'ux' | 'graphic' | 'brand' | 'space';
```

### StyleType

```typescript
type StyleType = 'modern' | 'classic' | 'vibrant' | 'minimal';
```

### MoodType

```typescript
type MoodType = 'professional' | 'playful' | 'calm' | 'energetic';
```

### IndustryType

```typescript
type IndustryType = 'tech' | 'finance' | 'healthcare' | 'education' | 'retail';
```

---

## 错误处理

所有方法都返回 Promise，建议使用 try-catch 进行错误处理：

```javascript
try {
    const result = await assistant.suggestDesign(context);
    console.log(result);
} catch (error) {
    console.error('设计建议生成失败:', error.message);
}
```