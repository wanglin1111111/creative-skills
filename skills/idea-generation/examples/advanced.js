/**
 * 高级使用示例
 * Advanced Usage Examples
 */

const IdeaGenerator = require('../src/index');

async function advancedExamples() {
  const generator = new IdeaGenerator();

  console.log('=== 创意生成技能高级示例 ===\n');

  // 1. 完整创意流程
  console.log('1. 完整创意流程');
  console.log('===================');
  await fullCreativeProcess(generator, '可持续时尚');
  console.log();

  // 2. 多维度分析
  console.log('2. 多维度分析');
  console.log('===================');
  await multiDimensionalAnalysis(generator, '远程办公');
  console.log();

  // 3. 创意迭代优化
  console.log('3. 创意迭代优化');
  console.log('===================');
  await iterativeRefinement(generator, '智慧城市解决方案');
  console.log();

  // 4. 团队协作创意
  console.log('4. 团队协作创意');
  console.log('===================');
  await teamCollaboration(generator, '健康科技产品');
}

/**
 * 完整创意流程
 */
async function fullCreativeProcess(generator, topic) {
  console.log(`主题: ${topic}\n`);

  // 步骤1: 趋势洞察
  console.log('步骤1: 趋势洞察');
  const trends = await generator.trendInsight(topic, {
    timeframe: '3years',
    depth: 'comprehensive'
  });
  console.log(`  发现 ${trends.currentTrends.length} 个当前趋势`);
  console.log(`  识别 ${trends.opportunities.length} 个创新机会`);

  // 步骤2: 基于机会进行头脑风暴
  console.log('\n步骤2: 头脑风暴');
  const topOpportunity = trends.opportunities[0].opportunity;
  const ideas = await generator.brainstorm(`${topic} - ${topOpportunity}`, {
    technique: 'scamper',
    count: 20
  });
  console.log(`  生成 ${ideas.ideas.length} 个创意想法`);
  console.log(`  最佳创意: ${ideas.ideas[0].content}`);

  // 步骤3: 构建思维导图
  console.log('\n步骤3: 构建思维导图');
  const map = await generator.mindMap(ideas.ideas[0].content, {
    depth: 3,
    branches: 4
  });
  console.log(`  创建 ${map.metadata.totalNodes} 个节点的思维导图`);

  // 步骤4: 跨界联想
  console.log('\n步骤4: 跨界联想');
  const connections = await generator.crossConnect(topic, '循环经济', {
    method: 'analogy',
    count: 10
  });
  console.log(`  发现 ${connections.connections.length} 个跨界连接`);
  console.log(`  最佳连接: ${connections.connections[0].description}`);

  return { trends, ideas, map, connections };
}

/**
 * 多维度分析
 */
async function multiDimensionalAnalysis(generator, topic) {
  console.log(`主题: ${topic}\n`);

  // 并行执行多个分析
  const [shortTerm, midTerm, longTerm] = await Promise.all([
    generator.trendInsight(topic, { timeframe: '1year' }),
    generator.trendInsight(topic, { timeframe: '3years' }),
    generator.trendInsight(topic, { timeframe: '5years' })
  ]);

  console.log('短期趋势 (1年):');
  shortTerm.currentTrends.forEach(t => console.log(`  - ${t.trend}`));

  console.log('\n中期趋势 (3年):');
  midTerm.predictions.forEach(p => console.log(`  - ${p.prediction}`));

  console.log('\n长期趋势 (5年):');
  longTerm.predictions.forEach(p => console.log(`  - ${p.prediction}`));

  // 综合分析
  const allOpportunities = [
    ...shortTerm.opportunities,
    ...midTerm.opportunities,
    ...longTerm.opportunities
  ];

  console.log(`\n综合机会总数: ${allOpportunities.length}`);
}

/**
 * 创意迭代优化
 */
async function iterativeRefinement(generator, topic) {
  console.log(`主题: ${topic}\n`);

  // 第一轮：广泛发散
  console.log('第一轮：广泛发散');
  const round1 = await generator.brainstorm(topic, {
    technique: 'free-association',
    count: 30
  });
  console.log(`  生成 ${round1.ideas.length} 个初始创意`);

  // 第二轮：聚焦最佳创意
  const top3 = round1.ideas.slice(0, 3);
  console.log('\n第二轮：聚焦TOP 3');
  
  const refinedIdeas = [];
  for (const idea of top3) {
    const refined = await generator.brainstorm(idea.content, {
      technique: 'scamper',
      count: 10
    });
    refinedIdeas.push(...refined.ideas);
  }
  console.log(`  深化生成 ${refinedIdeas.length} 个细化创意`);

  // 第三轮：跨界优化
  console.log('\n第三轮：跨界优化');
  const bestIdea = refinedIdeas[0];
  const crossRef = await generator.crossConnect(
    bestIdea.content,
    '物联网技术',
    { method: 'analogy', count: 5 }
  );
  console.log(`  发现 ${crossRef.connections.length} 个优化方向`);

  console.log('\n最终推荐创意:');
  console.log(`  ${bestIdea.content}`);
  console.log(`  评分: ${bestIdea.score.toFixed(1)}`);
}

/**
 * 团队协作创意
 */
async function teamCollaboration(generator, topic) {
  console.log(`主题: ${topic}\n`);

  // 模拟不同角色的视角
  const perspectives = [
    { role: '产品经理', focus: '用户需求和产品可行性' },
    { role: '技术专家', focus: '技术实现和创新' },
    { role: '市场专员', focus: '市场机会和竞争优势' },
    { role: '设计师', focus: '用户体验和美学设计' }
  ];

  const allIdeas = [];

  for (const perspective of perspectives) {
    console.log(`${perspective.role}视角:`);
    const ideas = await generator.brainstorm(topic, {
      technique: 'free-association',
      count: 10,
      context: `从${perspective.focus}角度思考`
    });
    
    console.log(`  贡献 ${ideas.ideas.length} 个创意`);
    ideas.ideas.slice(0, 2).forEach(idea => {
      console.log(`    - ${idea.content}`);
    });
    
    allIdeas.push(...ideas.ideas.map(idea => ({
      ...idea,
      perspective: perspective.role
    })));
    console.log();
  }

  // 汇总和排序
  const sortedIdeas = allIdeas.sort((a, b) => b.score - a.score);
  console.log('团队协作结果:');
  console.log(`  总创意数: ${sortedIdeas.length}`);
  console.log('  TOP 3创意:');
  sortedIdeas.slice(0, 3).forEach((idea, i) => {
    console.log(`    ${i + 1}. [${idea.perspective}] ${idea.content}`);
  });
}

// 运行示例
advancedExamples()
  .then(() => {
    console.log('\n✅ 高级示例运行完成');
  })
  .catch(error => {
    console.error('❌ 运行出错:', error);
  });