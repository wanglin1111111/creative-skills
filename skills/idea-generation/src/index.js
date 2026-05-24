/**
 * 创意生成技能主入口
 * Idea Generation Skill Main Entry
 */

const Brainstorm = require('./brainstorm');
const MindMap = require('./mindmap');
const CrossConnect = require('./crossconnect');
const TrendInsight = require('./trendinsight');

/**
 * 创意生成器类
 * Idea Generator Class
 */
class IdeaGenerator {
  /**
   * 构造函数
   * @param {Object} options - 配置选项
   */
  constructor(options = {}) {
    this.options = {
      language: 'zh-CN',
      maxIdeas: 50,
      ...options
    };
    
    // 初始化各模块
    this.brainstormModule = new Brainstorm(this.options);
    this.mindMapModule = new MindMap(this.options);
    this.crossConnectModule = new CrossConnect(this.options);
    this.trendInsightModule = new TrendInsight(this.options);
  }

  /**
   * 头脑风暴
   * @param {string} topic - 主题
   * @param {Object} options - 选项
   * @returns {Promise<Array>} 创意列表
   */
  async brainstorm(topic, options = {}) {
    return await this.brainstormModule.generate(topic, options);
  }

  /**
   * 生成思维导图
   * @param {string} topic - 主题
   * @param {Object} options - 选项
   * @returns {Promise<Object>} 思维导图结构
   */
  async mindMap(topic, options = {}) {
    return await this.mindMapModule.generate(topic, options);
  }

  /**
   * 跨界联想
   * @param {string} domain1 - 领域1
   * @param {string} domain2 - 领域2
   * @param {Object} options - 选项
   * @returns {Promise<Array>} 联想结果
   */
  async crossConnect(domain1, domain2, options = {}) {
    return await this.crossConnectModule.connect(domain1, domain2, options);
  }

  /**
   * 趋势洞察
   * @param {string} topic - 主题
   * @param {Object} options - 选项
   * @returns {Promise<Object>} 趋势分析结果
   */
  async trendInsight(topic, options = {}) {
    return await this.trendInsightModule.analyze(topic, options);
  }
}

module.exports = IdeaGenerator;