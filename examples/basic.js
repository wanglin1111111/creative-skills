/**
 * 基础使用示例
 * Basic Usage Examples
 */

const DesignAssistant = require('../src/index');

async function basicExample() {
    console.log('=== 设计辅助技能 - 基础示例 ===\n');

    // 创建设计助手实例
    const assistant = new DesignAssistant();

    // 1. 设计建议示例
    console.log('1. 获取设计建议');
    console.log('-------------------');
    
    const designSuggestions = await assistant.suggestDesign({
        type: 'ui',
        requirements: {
            description: '电商网站首页设计',
            priorities: ['用户体验', '转化率', '品牌一致性']
        },
        constraints: {
            time: '2周',
            budget: '中等'
        }
    });

    console.log('设计类型:', designSuggestions.type);
    console.log('建议数量:', designSuggestions.suggestions.length);
    console.log('第一条建议:', designSuggestions.suggestions[0].principle);
    console.log('\n');

    // 2. 配色方案示例
    console.log('2. 生成配色方案');
    console.log('-------------------');
    
    const colorPalette = await assistant.generatePalette({
        style: 'modern',
        mood: 'professional',
        industry: 'tech',
        count: 5,
        accessibility: true
    });

    console.log('风格:', colorPalette.style);
    console.log('主色:', colorPalette.palette.primary);
    console.log('次色:', colorPalette.palette.secondary);
    console.log('中性色:', colorPalette.palette.neutral.slice(0, 3));
    console.log('无障碍合规:', colorPalette.accessibility.wcagAACompliant);
    console.log('\n');

    // 3. 布局优化示例
    console.log('3. 优化布局结构');
    console.log('-------------------');
    
    const layoutOptimization = await assistant.optimizeLayout({
        elements: [
            { id: 'header', type: 'navigation', width: '100%', height: '60px' },
            { id: 'hero', type: 'banner', width: '100%', height: '400px' },
            { id: 'features', type: 'grid', columns: 3 },
            { id: 'footer', type: 'footer', width: '100%', height: '80px' }
        ],
        purpose: 'landing-page'
    });

    console.log('布局得分:', layoutOptimization.score);
    console.log('网格列数:', layoutOptimization.optimized.grid.columns);
    console.log('响应式变体:', Object.keys(layoutOptimization.responsiveVariants));
    console.log('优化建议数量:', layoutOptimization.suggestions.length);
    console.log('\n');

    // 4. 趋势分析示例
    console.log('4. 分析设计趋势');
    console.log('-------------------');
    
    const trendAnalysis = await assistant.analyzeTrend({
        domain: 'ui',
        timeframe: 'year',
        regions: ['global'],
        includePredictions: true
    });

    console.log('分析领域:', trendAnalysis.domain);
    console.log('当前趋势数量:', trendAnalysis.currentTrends.length);
    console.log('热门趋势:', trendAnalysis.currentTrends[0].name);
    console.log('新兴趋势:', trendAnalysis.emergingTrends[0]?.name || '无');
    console.log('\n');

    // 5. 导出CSS变量
    console.log('5. CSS变量导出');
    console.log('-------------------');
    console.log(colorPalette.cssVariables.slice(0, 200) + '...');
    console.log('\n');

    console.log('=== 示例完成 ===');
}

// 运行示例
basicExample().catch(console.error);