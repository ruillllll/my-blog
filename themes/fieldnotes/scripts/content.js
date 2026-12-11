const sections = {
  notes: {
    title: '学习笔记',
    path: 'notes/',
    description: '从基础概念到模型训练与 Agent 实践。'
  },
  papers: {
    title: '论文阅读',
    path: 'papers/',
    description: '梳理论文的研究问题、核心方法与实验结论。'
  },
  research: {
    title: '科研记录',
    path: 'research/',
    description: '记录实验设置、结果分析和复现过程。'
  },
  projects: {
    title: '项目展示',
    path: 'projects/',
    description: '记录项目的设计、实现与迭代。'
  },
  about: {
    title: '关于我',
    path: 'about/',
    description: '了解这个博客和我关注的方向。'
  }
};

const topics = [
  {
    title: '深度学习',
    slug: 'deep-learning',
    description: '神经网络、优化方法与训练实践',
    icon: 'network'
  },
  {
    title: '大语言模型',
    slug: 'llm',
    description: '模型架构、预训练与推理',
    icon: 'languages'
  },
  {
    title: '强化学习',
    slug: 'reinforcement-learning',
    description: '决策过程、价值函数与策略优化',
    icon: 'route'
  },
  {
    title: '大模型后训练',
    slug: 'post-training',
    description: '监督微调、偏好优化与评估',
    icon: 'sliders-horizontal'
  },
  {
    title: 'Agent',
    slug: 'agent',
    description: '工具调用、任务执行与轨迹评估',
    icon: 'bot'
  }
].map(topic => ({ ...topic, path: `notes/${topic.slug}/` }));

hexo.extend.helper.register('blog_section', function (section) {
  return Object.hasOwn(sections, section) ? sections[section] : undefined;
});

hexo.extend.helper.register('blog_topics', function () {
  return topics;
});

hexo.extend.helper.register('blog_posts', function (section, topic) {
  return this.site.posts.sort('date', -1).toArray().filter(post =>
    (!section || post.section === section) &&
    (!topic || post.topic === topic)
  );
});
