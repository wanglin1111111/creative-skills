/**
 * 基础使用示例
 * Basic Usage Examples
 */

const IdeaGenerator = require('../src/index');

async function basicExamples() {
  const generator = new IdeaGenerator({
    language: 'zh-CN',
    maxIdeas: 20
  });

  console.log('=== 创意生成技能基础示例 ===\n');

  // 1. 头脑风暴示例
  console.log('1. 头脑风暴示例');
  console.log('-------------------');
  const brainstormResult = await generator.brainstorm('智能家居产品创新', {
    technique: 'scamper',
    count: 10
  });
  console.log(`主题: ${brainstormResult.topic}`);
  console.log(`技术: ${brainstormResult.technique}`);
  console.log(`创意数量: ${brainstormResult.ideas.length}`);
  console.log('前3个创意:');
  brainstormResult.ideas.slice(0, 3).forEach((idea, i) => {
    console.log(`  ${i + 1}. ${idea.content} (评分: ${idea.score.toFixed(1)})`);
  });
  console.log();

  // 2. 思维导图示例
  console.log('2. 思维导图示例');
  console.log('-------------------');
  const mindMapResult = await generator.mindMap('数字营销策略', {
    depth: 2,
    branches: 4
  });
  console.log(`主题: ${mindMapResult.topic}`);
  console.log(`总节点数: ${mindMapResult.metadata.totalNodes}`);
  console.log('结构预览:');
  console.log(`  ${mindMapResult.structure.text}`);
  mindMapResult.structure.children.forEach((child, i) => {
    console.log(`    ├─ ${child.text}`);
  });
  console.log();

  // 3. 跨界联想示例
  console.log('3. 跨界联想示例');
  console.log('-------------------');
  const crossConnectResult = await generator.crossConnect('音乐', '建筑设计', {
    method: 'analogy',
    count: 5
  });
  console.log(`领域: ${crossConnectResult.domains.join(' ↔ ')}`);
  console.log(`方法: ${crossConnectResult.method}`);
  console.log('联想结果:');
  crossConnectResult.connections.slice(0, 3).forEach((conn, i) => {
    console.log(`  ${i + 1}. ${conn.description}`);
    console.log(`     可行性: ${conn.feasibility.toFixed(1)}%`);
  });
  console.log();

  // 4. 趋势洞察示例
  console.log('4. 趋势洞察示例');
  console.log('-------------------');
  const trendResult = await generator.trendInsight('人工智能教育', {
    timeframe: '3years',
    depth: 'comprehensive'
  });
  console.log(`主题: ${trendResult.topic}`);
  console.log(`时间范围: ${trendResult.timeframe}`);
  console.log('当前趋势:');
  trendResult.currentTrends.forEach((trend, i) => {
    console.log(`  ${i + 1}. ${trend.trend}`);
    console.log(`     动能: ${trend.momentum}, 影响: ${trend.impact}`);
  });
  console.log('未来预测:');
  trendResult.predictions.forEach((pred, i) => {
    console.log(`  ${i + 1}. ${pred.prediction}`);
    console.log(`     置信度: ${(pred.confidence * 100).toFixed(0)}%`);
  });
}

// 运行示例
basicExamples()
  .then(() => {
    console.log('\n✅ 示例运行完成');
  })
  .catch(error => {
    console.error('❌ 运行出错:', error);
  });