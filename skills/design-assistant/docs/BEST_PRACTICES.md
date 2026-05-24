# 最佳实践指南

本文档提供设计辅助技能的最佳实践和使用技巧。

## 目录

- [通用最佳实践](#通用最佳实践)
- [设计建议模块](#设计建议模块)
- [配色生成模块](#配色生成模块)
- [布局优化模块](#布局优化模块)
- [趋势分析模块](#趋势分析模块)
- [工作流集成](#工作流集成)
- [性能优化](#性能优化)

---

## 通用最佳实践

### 1. 合理设置配置选项

```javascript
// ✅ 推荐：根据项目需求配置
const assistant = new DesignAssistant({
    design: { maxSuggestions: 10 },
    palette: { defaultCount: 5 },
    layout: { gridSize: 8, maxWidth: 1200 }
});

// ❌ 不推荐：使用默认配置处理所有场景
const assistant = new DesignAssistant();
```

### 2. 异步操作处理

```javascript
// ✅ 推荐：使用 async/await
async function getDesignSuggestions() {
    try {
        const result = await assistant.suggestDesign(context);
        return result;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// ❌ 不推荐：忽略错误处理
const result = await assistant.suggestDesign(context);
```

### 3. 结果缓存

```javascript
// ✅ 推荐：缓存常用结果
const cache = new Map();

async function getCachedPalette(style) {
    if (cache.has(style)) {
        return cache.get(style);
    }
    const palette = await assistant.generatePalette({ style });
    cache.set(style, palette);
    return palette;
}
```

---

## 设计建议模块

### 1. 明确设计类型

```javascript
// ✅ 推荐：明确指定设计类型
const suggestions = await assistant.suggestDesign({
    type: 'ui',  // 明确指定UI设计
    requirements: { description: '电商网站首页' }
});

// ❌ 不推荐：模糊的设计类型
const suggestions = await assistant.suggestDesign({
    type: 'general',  // 过于模糊
    requirements: { description: '设计一个网站' }
});
```

### 2. 提供详细需求

```javascript
// ✅ 推荐：详细的需求描述
const result = await assistant.suggestDesign({
    type: 'ui',
    requirements: {
        description: '电商网站首页，需要展示商品分类、促销活动、推荐商品',
        priorities: ['用户体验', '转化率', '品牌一致性'],
        targetUsers: '25-40岁都市白领'
    },
    constraints: {
        time: '2周',
        budget: '中等',
        platform: '移动端优先'
    }
});
```

### 3. 迭代优化

```javascript
// ✅ 推荐：基于建议迭代优化
async function iterativeDesign(context) {
    let result = await assistant.suggestDesign(context);
    
    // 根据反馈调整需求
    context.requirements.feedback = '需要更强调促销区域';
    
    // 再次获取建议
    result = await assistant.suggestDesign(context);
    
    return result;
}
```

---

## 配色生成模块

### 1. 选择合适的风格

```javascript
// 科技产品 - 现代风格
const techPalette = await assistant.generatePalette({
    style: 'modern',
    mood: 'professional',
    industry: 'tech'
});

// 儿童产品 - 活力风格
const kidsPalette = await assistant.generatePalette({
    style: 'vibrant',
    mood: 'playful'
});

// 奢侈品牌 - 经典风格
const luxuryPalette = await assistant.generatePalette({
    style: 'classic',
    mood: 'professional'
});
```

### 2. 无障碍检查

```javascript
// ✅ 推荐：始终进行无障碍检查
const palette = await assistant.generatePalette({
    style: 'modern',
    accessibility: true  // 启用无障碍检查
});

if (!palette.accessibility.wcagAACompliant) {
    console.warn('配色方案未通过WCAG AA标准');
    palette.accessibility.recommendations.forEach(rec => {
        console.log('建议:', rec);
    });
}
```

### 3. 导出配置

```javascript
// CSS变量导出
const palette = await assistant.generatePalette({ style: 'modern' });

// 直接使用CSS变量
const styleElement = document.createElement('style');
styleElement.textContent = palette.cssVariables;
document.head.appendChild(styleElement);

// 或使用Tailwind配置
// tailwind.config.js
module.exports = palette.tailwindConfig;
```

### 4. 基于品牌色生成

```javascript
// ✅ 推荐：基于品牌色生成配色方案
const brandPalette = await assistant.generatePalette({
    baseColor: '#2563EB',  // 品牌主色
    count: 5,
    accessibility: true
});
```

---

## 布局优化模块

### 1. 提供完整的元素信息

```javascript
// ✅ 推荐：详细的元素信息
const layout = await assistant.optimizeLayout({
    elements: [
        {
            id: 'header',
            type: 'navigation',
            width: '100%',
            height: '60px',
            priority: 'high',
            content: '主导航栏'
        },
        {
            id: 'hero',
            type: 'banner',
            width: '100%',
            height: '400px',
            priority: 'high',
            content: '主要横幅'
        },
        {
            id: 'features',
            type: 'grid',
            columns: 3,
            priority: 'medium'
        }
    ],
    purpose: 'landing-page'
});
```

### 2. 使用响应式变体

```javascript
const layout = await assistant.optimizeLayout({ elements, purpose: 'landing-page' });

// 获取不同断点的布局方案
const { responsiveVariants } = layout;

// 移动端
console.log('移动端布局:', responsiveVariants.mobile);

// 平板
console.log('平板布局:', responsiveVariants.tablet);

// 桌面端
console.log('桌面端布局:', responsiveVariants.desktop);
```

### 3. 应用优化建议

```javascript
const layout = await assistant.optimizeLayout({ elements });

// 按优先级处理建议
layout.suggestions
    .sort((a, b) => a.priority - b.priority)
    .forEach(suggestion => {
        console.log(`优化建议: ${suggestion.action}`);
        console.log(`预期改进: ${suggestion.expectedImprovement}`);
    });
```

---

## 趋势分析模块

### 1. 选择合适的分析范围

```javascript
// 短期趋势 - 季度
const shortTerm = await assistant.analyzeTrend({
    domain: 'ui',
    timeframe: 'quarter'
});

// 中期趋势 - 年度
const mediumTerm = await assistant.analyzeTrend({
    domain: 'ui',
    timeframe: 'year'
});

// 长期趋势 - 三年
const longTerm = await assistant.analyzeTrend({
    domain: 'ui',
    timeframe: '3years'
});
```

### 2. 区域差异分析

```javascript
// 全球趋势
const globalTrends = await assistant.analyzeTrend({
    domain: 'ui',
    regions: ['global']
});

// 特定区域趋势
const regionalTrends = await assistant.analyzeTrend({
    domain: 'ui',
    regions: ['asia', 'europe', 'northAmerica']
});

// 比较区域差异
Object.entries(regionalTrends.regionalDifferences).forEach(([region, data]) => {
    console.log(`${region}特点:`, data.characteristics);
});
```

### 3. 结合当前和新兴趋势

```javascript
const trends = await assistant.analyzeTrend({
    domain: 'ui',
    includePredictions: true
});

// 当前可采用的成熟趋势
trends.currentTrends
    .filter(t => t.adoption === 'high')
    .forEach(trend => {
        console.log(`推荐采用: ${trend.name}`);
    });

// 关注新兴趋势
trends.emergingTrends
    .filter(t => t.potential === 'high')
    .forEach(trend => {
        console.log(`值得关注: ${trend.name} (${trend.timeToMainstream})`);
    });
```

---

## 工作流集成

### 1. 设计系统构建

```javascript
async function buildDesignSystem() {
    // 1. 获取设计建议
    const suggestions = await assistant.suggestDesign({
        type: 'ui',
        requirements: { description: '企业级设计系统' }
    });

    // 2. 生成配色方案
    const palette = await assistant.generatePalette({
        style: 'modern',
        mood: 'professional',
        accessibility: true
    });

    // 3. 优化基础布局
    const layout = await assistant.optimizeLayout({
        elements: [...],
        purpose: 'design-system'
    });

    // 4. 分析趋势
    const trends = await assistant.analyzeTrend({
        domain: 'ui',
        timeframe: 'year'
    });

    return {
        suggestions,
        palette,
        layout,
        trends
    };
}
```

### 2. 项目初始化

```javascript
async function initializeProject(projectType) {
    const config = {
        'ecommerce': {
            palette: { style: 'modern', mood: 'professional', industry: 'retail' },
            layout: { purpose: 'ecommerce' },
            trend: { domain: 'ui' }
        },
        'saas': {
            palette: { style: 'modern', mood: 'professional', industry: 'tech' },
            layout: { purpose: 'dashboard' },
            trend: { domain: 'ui' }
        },
        'portfolio': {
            palette: { style: 'minimal', mood: 'calm' },
            layout: { purpose: 'showcase' },
            trend: { domain: 'graphic' }
        }
    };

    const projectConfig = config[projectType];
    
    const [palette, layout, trends] = await Promise.all([
        assistant.generatePalette(projectConfig.palette),
        assistant.optimizeLayout(projectConfig.layout),
        assistant.analyzeTrend(projectConfig.trend)
    ]);

    return { palette, layout, trends };
}
```

---

## 性能优化

### 1. 并行请求

```javascript
// ✅ 推荐：并行执行独立任务
async function analyzeDesign() {
    const [suggestions, palette, layout, trends] = await Promise.all([
        assistant.suggestDesign(context),
        assistant.generatePalette(options),
        assistant.optimizeLayout(layoutData),
        assistant.analyzeTrend(params)
    ]);

    return { suggestions, palette, layout, trends };
}

// ❌ 不推荐：串行执行
async function analyzeDesign() {
    const suggestions = await assistant.suggestDesign(context);
    const palette = await assistant.generatePalette(options);
    const layout = await assistant.optimizeLayout(layoutData);
    const trends = await assistant.analyzeTrend(params);
    return { suggestions, palette, layout, trends };
}
```

### 2. 按需加载

```javascript
// ✅ 推荐：按需加载模块
const DesignAssistant = require('design-assistant-skill');

// 只使用配色功能时
const PaletteGenerator = require('design-assistant-skill/src/palette');
const paletteGenerator = new PaletteGenerator();
```

### 3. 结果复用

```javascript
// 缓存常用配色方案
const paletteCache = new Map();

async function getPalette(style) {
    const cacheKey = JSON.stringify(style);
    
    if (paletteCache.has(cacheKey)) {
        return paletteCache.get(cacheKey);
    }
    
    const palette = await assistant.generatePalette(style);
    paletteCache.set(cacheKey, palette);
    
    // 限制缓存大小
    if (paletteCache.size > 50) {
        const firstKey = paletteCache.keys().next().value;
        paletteCache.delete(firstKey);
    }
    
    return palette;
}
```

---

## 常见问题

### Q: 如何选择合适的配色风格？

A: 根据项目类型和目标用户选择：
- **科技产品**: modern + professional
- **儿童产品**: vibrant + playful
- **金融产品**: classic + professional
- **健康产品**: modern + calm

### Q: 布局优化建议如何应用？

A: 按优先级处理建议：
1. 先处理 `priority: 1` 的高优先级问题
2. 逐个验证优化效果
3. 使用响应式变体适配不同设备

### Q: 如何判断趋势是否适合采用？

A: 参考以下指标：
- `adoption: 'high'` - 成熟趋势，可放心采用
- `popularity >= 80` - 广泛认可，用户熟悉
- `recommendation` - 查看具体建议

---

## 更多资源

- [API文档](./API.md)
- [示例代码](../examples/)
- [问题反馈](https://github.com/your-repo/issues)