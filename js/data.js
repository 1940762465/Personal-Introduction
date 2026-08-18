/* ============ 内容数据（集中管理） ============
 * 视频资源路径统一指向「个人成果」目录。
 * 新增/修改内容时，只需编辑本文件即可，无需改动 HTML。
 */

// 视频资源目录（相对 index.html）
// ⚠️ 已切换为【2倍速 + 压缩】的视频目录（个人成果_2x）
// 所有视频均已完成 2 倍速处理（视频内容本身已是 2 倍速）并压缩为 H.264 MP4
// 说明：VIDEO_NSCC / VIDEO_DIDI 都是【目录】，实际视频文件由 data-src 拼接目录+文件名
const VIDEO_NSCC = '个人成果_2x/国家超算中心产出视频及部分结果演示';
const VIDEO_DIDI = '个人成果_2x';

// ============ 荣誉奖项 ============
const HONORS = [
  { year: '2024', name: '研究生学业一等奖学金' },
  { year: '2024', name: '校级优秀毕业生 · 优秀毕业论文' },
  { year: '2023', name: '北京市「互联网+」大赛三等奖' },
  { year: '2023', name: '「挑战杯」首都课外学术科技竞赛三等奖' },
  { year: '2022', name: '美国大学生数学建模竞赛二等奖' },
  { year: '2022', name: '全国大学生物理实验竞赛三等奖' },
  { year: '2022', name: '校级二等奖学金' },
  { year: '2021', name: 'MathorCup 数学建模竞赛三等奖' },
  { year: '2021', name: '校级二等奖学金' },
];

// ============ 技能栈（level: 入门 / 熟练） ============
const SKILLS = [
  {
    category: '编程语言',
    level: '入门',
    items: ['Python', 'SQL', 'R', 'MATLAB'],
  },
  {
    category: '深度学习 / 机器学习',
    level: '入门',
    items: ['PyTorch', 'scikit-learn', 'PEFT', 'TRL', 'LLaMA-Factory'],
  },
  {
    category: '大模型应用',
    level: '入门',
    items: ['大语言模型（LLM）', 'RAG 检索增强', '知识图谱', 'Agent 智能体', '多模态（VLM）'],
  },
  {
    category: '工程与工具',
    level: '入门',
    items: ['Docker', 'Linux', 'Git', 'Redis'],
  },
  {
    category: '其他领域',
    level: '了解',
    items: ['推荐系统'],
  },
];

// ============ 实习经历 ============
const EXPERIENCES = [
  {
    company: '国家超级计算成都中心',
    dept: '创新应用部',
    role: '技术/算法实习生',
    date: '2026.04 - 2026.08',
    project: '多模态数据集检索与标书生成 Agent 构建',
    points: [
      '参与设计并实现多源非结构化数据的多模态 RAG 系统，完成图片、文档、视频等数据的自动解析、知识抽取与融合，解决多源异构数据难以统一利用的问题。',
      '构建领域知识图谱，结合 LoRA 微调提升知识抽取稳定性，在 MSRA-NER、DuIE2.0 等公开数据集上实体识别与关系三元组抽取 F1 值达到 83.4%。',
      '设计融合 BM25、向量检索及知识图谱检索的多路召回框架，结合 Query 改写与重排序策略，在测试集上 Recall@20 达 86.6%、MRR 达 75.3%。',
      '基于开源 AGI Agent 框架二次开发标书生成 Skills，优化工具调用与记忆系统，实际测试中工具调用成功率 90%、任务完成率 85%。',
    ],
    result: '成果：完成多模态 RAG + 知识图谱 + Agent 的标书生成系统落地，并在真实业务数据上验证了检索与生成的稳定性。',
  },
  {
    company: '滴滴出行科技有限公司',
    dept: '地图事业部',
    role: '技术/算法实习生',
    date: '2025.06 - 2025.11',
    project: '线路推荐策略迭代自动化评估流程搭建',
    points: [
      '针对交通推荐策略迭代中人工评测周期长、成本高且一致性不足的问题，设计并实现基于大模型 Agent 的自动化评估系统，覆盖多源交通数据解析与策略规则校验。',
      '基于 VLM 完成高德路线截图等异构输入的信息解析，并结合交通站点数据进行错误纠正；基于 LangGraph 构建 Agent Workflow，实现多源数据自动抽取、清洗、对齐及结构化评测。',
      '针对线上大模型调用成本高、高并发评测的需求，基于业务标注数据对本地部署 Qwen3-0.6B 进行 LoRA + GRPO 微调，使模型评测准确率提升 23%，接近线上 API 模型效果。',
      '基于 Streamlit 搭建评测平台，结合 BrowserUse 实现自然语言驱动的网页操作与结果回传，实现端到端评测人工评测准确率 79.5%。',
    ],
    result: '成果：将策略评估周期由 15 天缩短至 2 天，降低约 90% 人工成本，实现端到端自动化评测。',
  },
  {
    company: '安芯网盾',
    dept: '研发部',
    role: 'Python 开发实习生',
    date: '2024.08 - 2024.12',
    project: '基于 Windows 和 Linux 主机日志的 UEBA 系统实现',
    points: [
      '针对被攻击 SSH 日志标注数据不足、攻击模式多样及低频慢速攻击难以检测等问题，设计并实现基于用户实体行为分析（UEBA）的端到端威胁检测系统。',
      '构建「用户-IP」行为画像，融合登录频率、时间规律、地理变化及命令序列等多维特征，利用 LSTM 捕获用户行为时序变化，提升异常行为表征能力。',
      '设计基于 Isolation Forest 伪标签与 Stacking、Boosting、Bagging Soft Voting 融合的检测方案，并结合 SHAP 实现检测结果可解释分析，将高风险行为及关键触发因素写入 ClickHouse 威胁情报库。',
    ],
    result: '成果：在测试集上实现 95.12% 的准确率与 86.36% 的加权 F1 值，支持安全运营人员进行攻击溯源。',
  },
];

// ============ 科研论文（英文名 + 链接） ============
const RESEARCH_PAPERS = [
  {
    badge: 'EAAI 一区 · 一审',
    title: 'LithoFuseNet: A multimodal log data fusion framework for lithology identification',
    desc: '针对传统测井岩性识别依赖单一数值模态的问题，提出数值-图像双模态融合的岩性识别框架，实现测井数据图像化表达，盲井测试取得 71% 准确率。',
    links: [
      { text: '代码仓库', url: 'https://github.com/1940762465/Multimodal-sequence-to-sequence-classification' },
    ],
  },
  {
    badge: 'SCI 二区',
    title: 'Lithology identification using stratigraphic continuity and petrophysical features of well logs',
    desc: '利用地层连续性与测井物性特征的岩性识别方法研究。',
    links: [
      { text: '论文链接', url: 'https://www.sciencedirect.com/science/article/pii/S2590123026009503' },
    ],
  },
  {
    badge: 'SCI 三区',
    title: 'Automated Machine Learning Method for Complex Lithology Identification Using Deep Adaptive Stacking',
    desc: '基于深度自适应堆叠的自动化机器学习方法，用于复杂岩性识别。',
    links: [
      { text: '论文链接', url: 'https://link.springer.com/article/10.1007/s11053-026-10737-5' },
    ],
  },
  {
    badge: 'SCI 三区',
    title: 'A Simplified Relationship Between the Zero-percolation Threshold and Fracture Set Properties',
    desc: '研究低概率渗透阈值与断裂集性质之间的简化关系。',
    links: [
      { text: '论文链接', url: 'https://se.copernicus.org/articles/16/1269/2025/' },
    ],
  },
];

// ============ 项目代码（中文名 + 链接） ============
const RESEARCH_CODES = [
  {
    title: '多模态岩性识别分类',
    desc: '基于序列到序列的多模态岩性识别分类开源代码，与 LithoFuseNet 论文对应。',
    links: [
      { text: 'GitHub 仓库', url: 'https://github.com/1940762465/Multimodal-sequence-to-sequence-classification' },
    ],
  },
  {
    title: '多模态知识图谱 RAG',
    desc: '面向多模态知识图谱的检索增强生成（RAG）方法开源代码。',
    links: [
      { text: 'GitHub 仓库', url: 'https://github.com/1940762465/MultiModeGraphRag' },
    ],
  },
];

// ============ 成果演示 ============
// 国家超算中心：分模块录制的多个视频
// 排序逻辑：入口 → 平台框架 → 底层知识能力 → 上层 Agent 应用（由浅入深、从基础到产出）
const DEMOS_NSCC = [
  { file: '用户登录.mp4', name: '用户登录', desc: '用户登录与权限功能，系统使用入口。' },
  { file: '平台基础功能.mp4', name: '平台基础功能', desc: '平台核心基础功能整体展示。' },
  { file: 'rag知识库召回.mp4', name: 'RAG 知识库召回', desc: 'RAG 多路召回效果演示。' },
  { file: '知识图谱.mp4', name: '知识图谱', desc: '领域知识图谱构建与展示。' },
  { file: '网络搜索.mp4', name: '网络搜索', desc: '联网搜索能力演示。' },
  { file: '文件管理.mp4', name: '文件管理', desc: '多源数据文件管理功能演示。' },
  { file: '标书生成结果.mp4', name: '标书生成结果', desc: 'Agent 自动生成标书的效果演示。' },
  { file: '网页制作.mp4', name: '网页制作', desc: 'Agent 自动制作网页效果。' },
  { file: 'PPT生成.mp4', name: 'PPT 生成', desc: 'Agent 自动生成 PPT。' },
];

// 滴滴出行：整段录制的单个视频
const DEMOS_DIDI = [
  {
    file: '滴滴实习产出演示.mp4',
    name: '线路推荐策略自动化评估流程',
    desc: '基于大模型 Agent 的自动化评估系统整体演示。',
  },
];
