// ==========================================
// 事件模板定义 — Event Templates
// ==========================================
// 本文件不参与运行，仅作为事件编写的参考手册。
// 复制模板 → 填入内容 → 粘贴到 events.js 的 events[] 中。
//
// 使用方式：
//   1. 确定你要写的事件类型，找到对应模板
//   2. 复制模板，替换所有 TODO 标记的字段
//   3. 删除不需要的可选字段（标注了 [可选] 的）
//   4. 粘贴到 events.js 的 events 数组中
//
// 命名规范：
//   事件 id:   snake_case，如 'science_gaokao', 'child_rebel_age'
//   flag:      snake_case，如 'science_track', 'good_university'
//   bond id:   snake_case，如 'bestfriend', 'first_love', 'lover'
//   dream id:  snake_case，如 'painter', 'write_book'
//   status id: snake_case，如 'anxiety', 'burnout'
//   resource id: snake_case，如 'diploma_good', 'house'

const EVENT_TEMPLATES = {

// ============================================================
// 〇、基础字段速查
// ============================================================
//
// ┌─────────────── 事件级字段 ───────────────┐
// │                                           │
// │  === 必填 ===                              │
// │  id            string     唯一标识         │
// │  name          string|fn  事件名称         │
// │  icon          string     Emoji 图标       │
// │  description   string|fn  事件描述         │
// │  ageRange      [min,max]  触发年龄区间     │
// │  energyCost    number     精力消耗(0-3)    │
// │  probability   0~1        出现概率         │
// │  choices       Choice[]   选项列表         │
// │                                           │
// │  === 可选：行为 ===                        │
// │  forceEvent    boolean    强制事件(不可跳过)│
// │  repeatable    boolean    可重复触发        │
// │                                           │
// │  === 可选：前置条件（全部满足才出现）===    │
// │  requirements   {attr:min}  属性门槛       │
// │  requireFlags   [flag]      必须有这些flag │
// │  excludeFlags   [flag]      不能有这些flag │
// │  requireBonds   [bondId]    必须有这些羁绊 │
// │  excludeBonds   [bondId]    不能有这些羁绊 │
// │  requireStatus  [statusId]  必须有这些状态 │
// │  excludeStatus  [statusId]  不能有这些状态 │
// │  requireResources [resId]   必须有这些资源 │
// │  requireDreams  [dreamId]   必须有进行中梦想│
// │  minExperience  number      隐藏阅历门槛   │
// │                                           │
// └───────────────────────────────────────────┘
//
// ┌─────────────── 选项级字段 ───────────────┐
// │                                           │
// │  === 必填 ===                              │
// │  text          string    选项按钮文字      │
// │  effects       {attr:±n} 基础属性变化      │
// │                                           │
// │  === 可选：风险机制 ===                    │
// │  riskChance    0~1       失败概率          │
// │  risk          {attr:±n, desc:string}      │
// │                           失败时效果+描述  │
// │  successEffects {attr:±n} 成功时额外效果   │
// │                                           │
// │  === 可选：显示条件 ===                    │
// │  showIf  {                                │
// │    flag, excludeFlag,                     │
// │    bond, status, resource,                │
// │    minWealth, minKnowledge,               │
// │    minHealth, minSocial                   │
// │  }                                        │
// │  requirements  {attr:min}  属性门槛        │
// │                                           │
// │  === 可选：状态变更 ===                    │
// │  setFlag        string     设置flag        │
// │  setFlags       [string]   设置多个flag    │
// │  successSetFlag string     成功时设flag    │
// │  riskSetFlag    string     失败时设flag    │
// │                                           │
// │  === 可选：创建卡牌 ===                    │
// │  addBond     {id,name,icon,intimacy}       │
// │  modifyBond  {id,intimacy:±n}              │
// │  removeBond  string(bondId)                │
// │  addDream    {id,name,icon,difficulty}      │
// │  addResource {id,name,icon,value}          │
// │  addStatus   {id,name,icon,desc,duration}  │
// │  newCards     []  (保留字段，目前未用)      │
// │                                           │
// └───────────────────────────────────────────┘
//
// ┌─────────────── 属性名速查 ───────────────┐
// │  主属性(0-100): knowledge, creativity,    │
// │    wealth, health, social, happiness      │
// │  隐藏属性:  luck, experience, fame        │
// └───────────────────────────────────────────┘


// ============================================================
// 一、最简事件 — Simple Event
// ============================================================
// 适用：日常小事、氛围事件、简单选择
// 特点：只有 text + effects，无风险无副作用
SIMPLE: {
  id: 'TODO_event_id',
  name: 'TODO 事件名',
  icon: '📋',
  description: 'TODO 事件描述文字。',
  ageRange: [0, 80],        // TODO 适用年龄
  energyCost: 1,             // TODO 精力消耗 0-3
  probability: 0.5,          // TODO 出现概率 0-1
  choices: [
    { text: 'TODO 积极选项', effects: { happiness: 5 } },
    { text: 'TODO 消极选项', effects: { happiness: -3 } },
  ]
},

// ============================================================
// 二、强制事件 — Forced Event
// ============================================================
// 适用：人生必经关卡（出生、上学、高考、退休）
// 特点：forceEvent:true, 玩家无法跳过
// 注意：energyCost 通常为 0 的强制事件会自动弹出
FORCED: {
  id: 'TODO_forced_id',
  name: 'TODO 强制事件名',
  icon: '⚠️',
  description: 'TODO 无法回避的人生节点。',
  ageRange: [18, 18],        // TODO 精确年龄用 [N, N]
  energyCost: 0,             // 0 = 自动弹出; >0 = 需手动点击
  probability: 1.0,          // 强制事件一般 1.0
  forceEvent: true,
  choices: [
    { text: 'TODO 选择A', effects: { knowledge: 10 }, setFlag: 'TODO_flag_a' },
    { text: 'TODO 选择B', effects: { creativity: 10 }, setFlag: 'TODO_flag_b' },
  ]
},

// ============================================================
// 三、风险事件 — Risk Event
// ============================================================
// 适用：冒险、投资、竞赛、告白、创业等不确定结果
// 特点：riskChance 判定成败，分别有不同效果
// 注意：实际风险 = riskChance - luck*0.002 - experience*0.001
//       钳制在 [0.05, 0.95]
RISK: {
  id: 'TODO_risk_id',
  name: 'TODO 风险事件名',
  icon: '🎲',
  description: 'TODO 有风险的事件描述。',
  ageRange: [18, 50],
  energyCost: 2,
  probability: 0.5,
  choices: [
    {
      text: 'TODO 冒险选项',
      effects: { creativity: 5 },          // 无论成败都有的基础效果
      riskChance: 0.4,                      // 40% 概率失败
      risk: {                               // 失败时
        wealth: -10, happiness: -8,
        desc: 'TODO 失败描述文字...'
      },
      successEffects: { wealth: 15 },       // [可选] 成功时额外奖励
      successSetFlag: 'TODO_success_flag',  // [可选] 成功时设 flag
      riskSetFlag: 'TODO_fail_flag',        // [可选] 失败时设 flag
    },
    { text: 'TODO 保守选项', effects: { happiness: 3 } },
  ]
},

// ============================================================
// 四、创建羁绊事件 — Bond Event
// ============================================================
// 适用：交朋友、恋爱、结婚、生子、养宠物
// bondType 由 id 自动推断：
//   family: father/mother/sibling
//   child:  child/grandchild
//   lover:  lover/first_love/college_lover
//   pet:    pet
//   friend: 其他所有
BOND_CREATE: {
  id: 'TODO_bond_id',
  name: 'TODO 遇到某人',
  icon: '💕',
  description: 'TODO 建立关系的描述。',
  ageRange: [14, 35],
  energyCost: 2,
  probability: 0.5,
  requirements: { social: 20 },  // [可选] 属性门槛
  choices: [
    {
      text: 'TODO 建立关系',
      effects: { happiness: 10, social: 5 },
      addBond: {
        id: 'TODO_bond_id',      // lover / bestfriend / child 等
        name: 'TODO 显示名',     // '爱人' / '好友小明' / '孩子'
        icon: '❤️',              // 卡片图标
        intimacy: 70              // 初始亲密度 0-100
      }
    },
    { text: 'TODO 拒绝/回避', effects: { happiness: -3 } },
  ]
},

// ============================================================
// 五、修改/移除羁绊事件 — Bond Modify Event
// ============================================================
// 适用：吵架、和好、离婚、亲人离世
BOND_MODIFY: {
  id: 'TODO_bond_modify_id',
  name: 'TODO 关系变化',
  icon: '💔',
  description: 'TODO 关系发生变化的描述。',
  ageRange: [20, 60],
  energyCost: 1,
  probability: 0.5,
  requireBonds: ['lover'],       // [可选] 必须有此羁绊
  choices: [
    {
      text: 'TODO 修复关系',
      effects: { happiness: 5 },
      modifyBond: { id: 'lover', intimacy: 15 }     // 亲密度 +15
    },
    {
      text: 'TODO 恶化/分离',
      effects: { happiness: -15 },
      removeBond: 'lover',                            // 移除羁绊
      setFlag: 'divorced',
      addStatus: { id: 'heartbroken', name: '心碎', icon: '💔', desc: '心里空了一块', duration: 5 }
    },
  ]
},

// ============================================================
// 六、创建梦想事件 — Dream Event
// ============================================================
// 适用：发现兴趣、立下志向、开始追梦
// difficulty 影响进度速度：progressPerEP = max(5, 30 - difficulty*0.25)
//   30难度 → 22.5%/EP    50难度 → 17.5%/EP
//   70难度 → 12.5%/EP    95难度 → 6.25%/EP
// 完成后自动设置 flag: 'dream_{id}_complete'
DREAM: {
  id: 'TODO_dream_id',
  name: 'TODO 发现梦想',
  icon: '🌟',
  description: 'TODO 梦想萌发的描述。',
  ageRange: [10, 40],
  energyCost: 1,
  probability: 0.5,
  choices: [
    {
      text: 'TODO 追梦',
      effects: { creativity: 8, happiness: 5 },
      addDream: {
        id: 'TODO_dream_id',    // 'painter' / 'write_book' / 'entrepreneur'
        name: 'TODO 梦想名',    // 显示在梦想卡片上
        icon: '🎨',
        difficulty: 60           // 0-100，越高越难完成
      }
    },
    { text: 'TODO 放弃/观望', effects: { happiness: -3 } },
  ]
},

// ============================================================
// 七、创建资源事件 — Resource Event
// ============================================================
// 适用：获得学历、证书、房产、奖项等持久性资源
RESOURCE: {
  id: 'TODO_resource_id',
  name: 'TODO 获得资源',
  icon: '🎓',
  description: 'TODO 获得资源的描述。',
  ageRange: [18, 30],
  energyCost: 2,
  probability: 0.7,
  choices: [
    {
      text: 'TODO 获取资源',
      effects: { knowledge: 10 },
      addResource: {
        id: 'TODO_resource_id',   // 'diploma_good' / 'house' / 'award'
        name: 'TODO 资源名',      // 显示在卡片上
        icon: '🎓',
        value: 'TODO 资源描述'     // 附加信息如 '985' / '按揭中'
      }
    },
    { text: 'TODO 放弃', effects: {} },
  ]
},

// ============================================================
// 八、创建状态事件 — Status Event
// ============================================================
// 适用：焦虑、灵感、疾病、怀旧等临时效果
// duration: 持续回合数，每回合 -1，到 0 自动消失
// 状态影响精力：anxiety=-1, inspiration=+2, serious_illness=-2
STATUS: {
  id: 'TODO_status_id',
  name: 'TODO 状态事件',
  icon: '😰',
  description: 'TODO 状态变化的描述。',
  ageRange: [10, 70],
  energyCost: 0,
  probability: 0.3,
  forceEvent: true,
  choices: [
    {
      text: 'TODO 获得负面状态',
      effects: { happiness: -5 },
      addStatus: {
        id: 'TODO_status_id',   // 'anxiety' / 'burnout' / 'inspiration'
        name: 'TODO 状态名',    // 显示在状态栏
        icon: '😰',
        desc: 'TODO 状态描述',  // 鼠标悬停提示
        duration: 3              // 持续3回合
      }
    },
    { text: 'TODO 避免状态', effects: { happiness: 3 } },
  ]
},

// ============================================================
// 九、链条事件 — Chain Event (核心模板)
// ============================================================
// 适用：由前序选择触发的后续事件
// 特点：有 requireFlags / excludeFlags 等前置条件
// 配合 chains.js 的延迟触发系统使用
// 也可直接放在 events.js 中由 getAvailableEvents 过滤
CHAIN: {
  id: 'TODO_chain_id',
  name: 'TODO 链条后续事件',
  icon: '🔗',
  description: 'TODO 由之前选择引发的后续。',
  ageRange: [25, 40],
  energyCost: 2,
  probability: 0.7,
  // — 前置条件 —
  requireFlags: ['TODO_previous_flag'],     // 必须有（之前选过X）
  excludeFlags: ['TODO_blocking_flag'],     // [可选] 不能有
  requireBonds: ['lover'],                  // [可选] 必须有此羁绊
  excludeBonds: ['first_love'],             // [可选] 不能有此羁绊
  requireStatus: ['anxiety'],               // [可选] 必须有此状态
  excludeStatus: ['serious_illness'],       // [可选] 不能有此状态
  requireResources: ['diploma'],            // [可选] 必须有此资源
  requireDreams: ['painter'],               // [可选] 必须有进行中梦想
  minExperience: 30,                        // [可选] 阅历门槛
  choices: [
    { text: 'TODO 选项A', effects: { wealth: 10 }, setFlag: 'TODO_next_flag' },
    { text: 'TODO 选项B', effects: { happiness: 5 } },
  ]
},

// ============================================================
// 十、动态文本事件 — Dynamic Text Event
// ============================================================
// 适用：同一事件根据不同人生路线显示不同文字
// name 和 description 可以是 (state) => string 函数
// state 就是 GameState 对象，可访问 flags/attributes/permanentCards 等
DYNAMIC: {
  id: 'TODO_dynamic_id',
  name: (state) => {
    if (state.flags.corporate) return 'TODO 大公司版标题';
    if (state.flags.civil_servant) return 'TODO 公务员版标题';
    return 'TODO 默认标题';
  },
  icon: '🔀',
  description: (state) => {
    if (state.flags.corporate) return 'TODO 大公司版描述...';
    if (state.flags.civil_servant) return 'TODO 公务员版描述...';
    return 'TODO 默认描述...';
  },
  ageRange: [30, 50],
  energyCost: 1,
  probability: 0.5,
  choices: [
    { text: 'TODO 选项A', effects: { happiness: 5 } },
    { text: 'TODO 选项B', effects: { knowledge: 5 } },
  ]
},

// ============================================================
// 十一、条件选项事件 — Conditional Choices Event
// ============================================================
// 适用：不同选项需满足不同条件才显示
// 注意：至少保留一个无 showIf 的兜底选项
//
// showIf 支持的条件：
//   flag: 'flag_name'          必须有此 flag
//   excludeFlag: 'flag_name'   不能有此 flag
//   bond: 'bond_id'            必须有此羁绊
//   status: 'status_id'        必须有此状态
//   resource: 'resource_id'    必须有此资源
//   minWealth: number          财富门槛
//   minKnowledge: number       知识门槛
//   minHealth: number          健康门槛
//   minSocial: number          社交门槛
CONDITIONAL: {
  id: 'TODO_conditional_id',
  name: 'TODO 有条件选项的事件',
  icon: '🔒',
  description: 'TODO 根据状态出现不同选择。',
  ageRange: [20, 60],
  energyCost: 1,
  probability: 0.5,
  choices: [
    {
      text: 'TODO 有钱人的选择',
      effects: { happiness: 10, wealth: -15 },
      showIf: { minWealth: 40 }
    },
    {
      text: 'TODO 有朋友时的选择',
      effects: { social: 5, happiness: 5 },
      showIf: { bond: 'bestfriend' }
    },
    {
      text: 'TODO 兜底选项（始终显示）',    // 无 showIf = 始终可见
      effects: { happiness: -3 }
    },
  ]
},

// ============================================================
// 十二、回忆事件 — Memory Event (60岁+)
// ============================================================
// 适用：老年时回顾人生关键选择
// 特点：动态文本 + 根据 flags 呈现不同回忆内容
// 注意：自动生成的回忆由 chains.js 的 generateMemoryEvents 处理
//       这里是手写的固定回忆事件模板
MEMORY: {
  id: 'TODO_memory_id',
  name: 'TODO 回忆名',
  icon: '🌅',
  description: (state) => {
    // 根据人生经历生成不同回忆文字
    if (state.flags.TODO_flag_a) return 'TODO 选过A路线时的回忆...';
    if (state.flags.TODO_flag_b) return 'TODO 选过B路线时的回忆...';
    return 'TODO 通用回忆...';
  },
  ageRange: [60, 78],
  energyCost: 0,
  probability: 0.5,
  forceEvent: true,
  minExperience: 50,           // [可选] 需要足够阅历
  choices: [
    { text: 'TODO 释然', effects: { happiness: 10 } },
    { text: 'TODO 遗憾', effects: { happiness: -3, creativity: 5 } },
    {
      text: 'TODO 和后辈分享',
      effects: { social: 5, happiness: 5 },
      showIf: { bond: 'child' },
      modifyBond: { id: 'child', intimacy: 5 }
    },
  ]
},

// ============================================================
// 十三、复合事件 — Full-Featured Event (所有功能的集大成者)
// ============================================================
// 适用：大型叙事节点，如高考、创业、结婚等
// 把所有可用字段都展示出来，按需删减
FULL: {
  id: 'TODO_full_id',
  name: (state) => state.flags.TODO ? 'TODO 条件名' : 'TODO 默认名',
  icon: '🌟',
  description: (state) => {
    if (state.flags.TODO) return 'TODO 条件描述';
    return 'TODO 默认描述';
  },
  ageRange: [18, 50],
  energyCost: 3,
  probability: 0.8,
  forceEvent: true,
  // repeatable: false,

  // 前置条件
  requireFlags: ['TODO_flag'],
  excludeFlags: ['TODO_block'],
  // requireBonds: ['lover'],
  // excludeBonds: [],
  // requireStatus: [],
  // excludeStatus: ['serious_illness'],
  // requireResources: ['diploma'],
  // requireDreams: [],
  // minExperience: 30,
  requirements: { knowledge: 40 },

  choices: [
    {
      // 完整选项：风险 + 成功奖励 + 创建梦想 + 设 flag + 有门槛
      text: 'TODO 最复杂选项',
      effects: { creativity: 10, happiness: 5 },
      requirements: { knowledge: 50 },
      riskChance: 0.3,
      risk: { wealth: -20, happiness: -10, desc: 'TODO 失败描述' },
      successEffects: { wealth: 20, fame: 10 },
      successSetFlag: 'TODO_success',
      riskSetFlag: 'TODO_fail',
      addDream: { id: 'TODO', name: 'TODO', icon: '🚀', difficulty: 70 },
      addBond: { id: 'TODO', name: 'TODO', icon: '❤️', intimacy: 75 },
      addResource: { id: 'TODO', name: 'TODO', icon: '🎓', value: 'TODO' },
      addStatus: { id: 'TODO', name: 'TODO', icon: '✨', desc: 'TODO', duration: 3 },
      modifyBond: { id: 'mother', intimacy: 10 },
      setFlag: 'TODO_always_flag',
      setFlags: ['TODO_flag1', 'TODO_flag2'],
    },
    {
      // 条件选项
      text: 'TODO 有条件的选项',
      effects: { social: 5 },
      showIf: { bond: 'lover', minWealth: 30 },
    },
    {
      // 兜底选项
      text: 'TODO 保守选项',
      effects: { happiness: 3 },
    },
  ]
},
};


// ============================================================
// chains.js 链条规则模板
// ============================================================
// 粘贴到 chains.js 的 chains 对象对应分类下
//
// 链条规则字段：
//   trigger:  触发条件
//     { flag: 'flag_name' }         flag 被设置时触发
//     { bond: 'bond_id' }           存在此羁绊时触发
//     { status: 'status_id' }       存在此状态时触发
//   delay:    [最小年, 最大年]       延迟区间 (从 flag 设置时算起)
//   eventId:  string                固定触发某个事件
//   events:   [string]              随机触发列表中的一个事件
//
// 示例：
// { trigger: { flag: 'married' }, delay: [1, 3], events: ['newlywed_life', 'family_pressure_child'] },
// { trigger: { flag: 'startup_fail' }, delay: [1, 2], eventId: 'debt_crisis' },

const CHAIN_RULE_TEMPLATE = {
  trigger: { flag: 'TODO_flag' },
  delay: [2, 4],
  // 二选一：
  eventId: 'TODO_single_event',        // 固定触发一个
  // events: ['TODO_a', 'TODO_b'],     // 或随机触发一个
};


// ============================================================
// 常用 Flag 清单 (已在项目中使用)
// ============================================================
//
// === 教育 ===
// science_track        选了理科
// arts_track           选了文科
// art_track            选了艺术
// good_university      好大学 (985)
// normal_university    普通大学
// no_college           没上大学
// art_school           艺术院校
// graduate_study       考研/读研
// research_path        走科研路线
// thesis_done          论文完成
// quit_academia        放弃学术
//
// === 职业 ===
// corporate            进大公司
// corporate_manager    升到管理层
// want_leave_corporate 想离开大公司
// quit_corporate       辞职了
// civil_servant        考上公务员
// civil_promoted       公务员晋升
// civil_clean          公务员清廉
// civil_corrupt        公务员腐败
// startup_success      创业成功
// startup_fail         创业失败
// serial_entrepreneur  连续创业者
// investor             做投资人
// factory_worker       工厂工人
// factory_leader       车间主任
// self_learner         自学者
// self_made            草根逆袭
// craftsman            手艺人
// comeback_kid         东山再起
// went_bankrupt        破产过
// debt_struggling      在还债
//
// === 感情 ===
// married              已婚
// divorced             离异
// second_marriage      二婚
// dink                 丁克
// want_child           想要孩子
//
// === 家庭 ===
// has_child            有孩子
// parent_sick          父母生病
// poor_family_origin   清贫出身
// helped_child_career  帮孩子找工作
//
// === 健康 ===
// health_neglect               忽视健康
// health_conscious             注重健康
// serious_illness_diagnosed    确诊重疾
//
// === 生活 ===
// own_house            有房
// early_retire         提前退休
//
// === 梦想完成 (自动生成: dream_{id}_complete) ===
// dream_painter_complete
// dream_write_book_complete
// dream_entrepreneur_complete
// dream_musician_complete
// dream_academic_complete
// dream_astronaut_complete
// ...


// ============================================================
// 常用 Bond ID 清单
// ============================================================
//
// === 家庭 (bondType: family, 永不自然断裂) ===
// father         爸爸
// mother         妈妈
// sibling        兄弟姐妹
//
// === 子女 (bondType: child) ===
// child          孩子
// grandchild     孙子/孙女
//
// === 恋人 (bondType: lover, 亲密度>60 +幸福, <30 -幸福) ===
// first_love     初恋
// college_lover  大学恋人
// lover          爱人/伴侣
//
// === 朋友 (bondType: friend, 闲置>5回合且亲密<30自动断裂) ===
// bestfriend     好友
// mentor         导师
// colleague      同事
// ...自定义
//
// === 宠物 (bondType: pet, 12回合后死亡) ===
// pet            宠物


// ============================================================
// 常用 Status ID 清单
// ============================================================
//
// === 影响精力的状态 (在 calculateEnergy 中检查) ===
// anxiety             焦虑        精力 -1
// inspiration         灵感迸发    精力 +2
// serious_illness     重疾        精力 -2
//
// === 纯叙事状态 (不影响精力，仅影响事件可见性) ===
// secret_crush        暗恋
// burnout             过劳
// heartbroken         心碎
// nostalgia           怀旧
// loneliness          孤独
// inferiority         自卑
// guilt               愧疚
// regret_startup      创业遗憾
// under_treatment     治疗中
// dream_doubt         自我怀疑
// newlywed_friction   新婚磨合
// marriage_doubt      婚姻迷茫
// deep_regret         终生遗憾
// memory_warmth       温暖回忆
// childhood_nostalgia 童心
// late_regret         淡淡遗憾
