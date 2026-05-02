/**
 * 高级使用示例
 * Advanced Usage Examples
 */

const DesignAssistant = require('../src/index');

async function advancedExample() {
    console.log('=== 设计辅助技能 - 高级示例 ===\n');

    // 创建带配置的设计助手实例
    const assistant = new DesignAssistant({
        design: { maxSuggestions: 10 },
        palette: { defaultCount: 6 },
        layout: {
            gridSize: 8,
            maxWidth: 1440,
            breakpoints: {
                mobile: 480,
                tablet: 768,
                desktop: 1024,
                wide: 1440
            }
        }
    });

    // 1. 构建完整设计系统
    console.log('1. 构建设计系统');
    console.log('===================\n');

    async function buildDesignSystem(projectType) {
        console.log(`正在为 ${projectType} 项目构建设计系统...\n`);

        // 并行获取所有设计资源
        const [suggestions, palette, layout, trends] = await Promise.all([
            assistant.suggestDesign({
                type: 'ui',
                requirements: {
                    description: `${projectType}平台设计系统`,
                    priorities: ['一致性', '可扩展性', '易维护性'],
                    targetUsers: '设计师和开发者'
                }
            }),
            assistant.generatePalette({
                style: projectType === 'enterprise' ? 'classic' : 'modern',
                mood: 'professional',
                industry: projectType === 'ecommerce' ? 'retail' : 'tech',
                count: 6,
                accessibility: true
            }),
            assistant.optimizeLayout({
                elements: [
                    { id: 'sidebar', type: 'navigation', width: '240px' },
                    { id: 'main', type: 'content', width: 'flexible' },
                    { id: 'header', type: 'toolbar', height: '56px' }
                ],
                purpose: 'dashboard'
            }),
            assistant.analyzeTrend({
                domain: 'ui',
                timeframe: 'year',
                includePredictions: true
            })
        ]);

        return {
            name: `${projectType} Design System`,
            suggestions,
            palette,
            layout,
            trends,
            generatedAt: new Date().toISOString()
        };
    }

    const designSystem = await buildDesignSystem('enterprise');
    
    console.log('设计系统名称:', designSystem.name);
    console.log('设计原则数量:', designSystem.suggestions.principles.length);
    console.log('配色方案主色:', designSystem.palette.palette.primary);
    console.log('布局得分:', designSystem.layout.score);
    console.log('趋势预测:', designSystem.trends.predictions.shortTerm.trends);
    console.log('\n');

    // 2. 品牌配色定制
    console.log('2. 品牌配色定制');
    console.log('===================\n');

    async function createBrandPalette(brandColor, brandName) {
        console.log(`为 ${brandName} 生成品牌配色方案...\n`);

        const palette = await assistant.generatePalette({
            baseColor: brandColor,
            count: 7,
            accessibility: true
        });

        // 分析配色特点
        const analysis = {
            dominantTone: analyzeColorTone(brandColor),
            contrastQuality: palette.accessibility.wcagAACompliant ? '优秀' : '需优化',
            recommendedUsage: generateUsageGuide(palette)
        };

        return {
            brandName,
            brandColor,
            palette,
            analysis,
            implementation: {
                css: palette.cssVariables,
                tailwind: palette.tailwindConfig
            }
        };
    }

    function analyzeColorTone(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        if (r > g && r > b) return '暖色调';
        if (b > r && b > g) return '冷色调';
        if (g > r && g > b) return '自然色调';
        return '中性色调';
    }

    function generateUsageGuide(palette) {
        return {
            primary: '品牌标识、主要按钮、重要标题',
            secondary: '辅助按钮、图标、次要信息',
            accent: '强调元素、通知、特殊状态',
            neutral: '文本、背景、边框、分割线'
        };
    }

    const brandPalette = await createBrandPalette('#2563EB', 'TechBrand');
    
    console.log('品牌名称:', brandPalette.brandName);
    console.log('品牌主色:', brandPalette.brandColor);
    console.log('色调分析:', brandPalette.analysis.dominantTone);
    console.log('对比度质量:', brandPalette.analysis.contrastQuality);
    console.log('颜色数量:', brandPalette.palette.colors.length);
    console.log('\n');

    // 3. 响应式布局方案
    console.log('3. 响应式布局方案');
    console.log('===================\n');

    async function createResponsiveLayout(elements) {
        console.log('生成响应式布局方案...\n');

        const layout = await assistant.optimizeLayout({
            elements,
            constraints: {
                minWidth: 320,
                maxWidth: 1440
            },
            purpose: 'responsive-website'
        });

        // 为每个断点生成具体方案
        const responsivePlan = {};
        
        Object.entries(layout.responsiveVariants).forEach(([breakpoint, config]) => {
            responsivePlan[breakpoint] = {
                columns: config.columns,
                width: config.width,
                adjustments: config.adjustments,
                css: generateBreakpointCSS(breakpoint, config)
            };
        });

        return {
            layout,
            responsivePlan,
            overallScore: layout.score,
            recommendations: layout.suggestions.map(s => s.action)
        };
    }

    function generateBreakpointCSS(breakpoint, config) {
        const widthMap = {
            mobile: 480,
            tablet: 768,
            desktop: 1024,
            wide: 1440
        };

        return `
@media (max-width: ${widthMap[breakpoint] || 768}px) {
    .container {
        grid-template-columns: repeat(${config.columns}, 1fr);
    }
}`;
    }

    const responsiveLayout = await createResponsiveLayout([
        { id: 'nav', type: 'navigation', priority: 'high' },
        { id: 'hero', type: 'banner', priority: 'high' },
        { id: 'content', type: 'main', priority: 'high' },
        { id: 'sidebar', type: 'aside', priority: 'medium' },
        { id: 'footer', type: 'footer', priority: 'low' }
    ]);

    console.log('布局总分:', responsiveLayout.overallScore);
    console.log('响应式断点:', Object.keys(responsiveLayout.responsivePlan));
    console.log('优化建议:', responsiveLayout.recommendations.slice(0, 3));
    console.log('\n');

    // 4. 趋势预测与决策
    console.log('4. 趋势预测与决策');
    console.log('===================\n');

    async function analyzeTrendsForDecision(domain) {
        console.log(`分析 ${domain} 领域趋势，辅助设计决策...\n`);

        const trends = await assistant.analyzeTrend({
            domain,
            timeframe: 'year',
            regions: ['asia', 'europe', 'northAmerica'],
            includePredictions: true
        });

        // 决策建议
        const decisionGuide = {
            adoptNow: trends.currentTrends
                .filter(t => t.adoption === 'high' && t.popularity >= 80)
                .map(t => ({
                    trend: t.name,
                    reason: t.recommendation,
                    examples: t.examples
                })),
            
            exploreSoon: trends.emergingTrends
                .filter(t => t.potential === 'high')
                .map(t => ({
                    trend: t.name,
                    timeline: t.timeToMainstream,
                    description: t.description
                })),
            
            watchCarefully: trends.currentTrends
                .filter(t => t.adoption === 'medium')
                .map(t => ({
                    trend: t.name,
                    status: '观望',
                    suggestion: '适合创新项目尝试'
                }))
        };

        return {
            domain,
            trends,
            decisionGuide,
            regionalInsights: trends.regionalDifferences
        };
    }

    const trendDecision = await analyzeTrendsForDecision('ui');

    console.log('立即采用的趋势:');
    trendDecision.decisionGuide.adoptNow.forEach(t => {
        console.log(`  - ${t.trend}: ${t.reason}`);
    });

    console.log('\n值得探索的新兴趋势:');
    trendDecision.decisionGuide.exploreSoon.forEach(t => {
        console.log(`  - ${t.trend} (${t.timeline}): ${t.description}`);
    });

    console.log('\n区域差异:');
    Object.entries(trendDecision.regionalInsights).forEach(([region, data]) => {
        console.log(`  ${region}: ${data.characteristics.slice(0, 2).join(', ')}`);
    });
    console.log('\n');

    // 5. 综合项目初始化
    console.log('5. 综合项目初始化');
    console.log('===================\n');

    async function initializeProject(config) {
        console.log(`初始化 ${config.name} 项目...\n`);

        const startTime = Date.now();

        // 获取所有设计资源
        const resources = await buildDesignSystem(config.type);

        // 生成项目配置文件
        const projectConfig = {
            name: config.name,
            type: config.type,
            createdAt: new Date().toISOString(),
            
            design: {
                principles: resources.suggestions.principles,
                guidelines: resources.suggestions.suggestions.slice(0, 5)
            },
            
            colors: {
                palette: resources.palette.palette,
                cssVariables: resources.palette.cssVariables,
                tailwindConfig: resources.palette.tailwindConfig
            },
            
            layout: {
                gridSystem: resources.layout.gridSystem,
                responsive: resources.layout.responsiveVariants,
                css: resources.layout.cssCode
            },
            
            trends: {
                current: resources.trends.currentTrends.slice(0, 3),
                emerging: resources.trends.emergingTrends.slice(0, 2),
                predictions: resources.trends.predictions
            }
        };

        const duration = Date.now() - startTime;

        return {
            projectConfig,
            duration,
            summary: {
                designPrinciples: projectConfig.design.principles.length,
                colorCount: projectConfig.colors.palette.primary.length,
                layoutScore: resources.layout.score,
                trendCount: projectConfig.trends.current.length
            }
        };
    }

    const project = await initializeProject({
        name: 'TechPlatform',
        type: 'enterprise'
    });

    console.log('项目初始化完成!');
    console.log('耗时:', project.duration, 'ms');
    console.log('设计原则数量:', project.summary.designPrinciples);
    console.log('配色数量:', project.summary.colorCount);
    console.log('布局得分:', project.summary.layoutScore);
    console.log('趋势追踪数量:', project.summary.trendCount);
    console.log('\n');

    console.log('=== 高级示例完成 ===');
}

// 运行示例
advancedExample().catch(console.error);