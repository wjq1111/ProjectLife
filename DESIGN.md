# 《一生》(A Lifetime) — 技术设计文档

## 一、项目概况

- **类型**: 卡牌堆叠 + 人生模拟（参考 Stacklands）
- **技术栈**: HTML / CSS / JavaScript（纯前端，无依赖）
- **一局时长**: ~80 回合（0-80岁），约 30-45 分钟
- **核心体验**: 不是为了赢，而是为了"活过"——在有限精力下做出选择，回首时感受心潮澎湃
- **总代码量**: 约 6,000+ 行（13 个 JS 模块 + 1 个 HTML）

---

## 二、项目结构

```
ProjectFactory/
├── index.html              主入口，包含所有页面结构
├── DESIGN.md               本文档
├── css/
│   ├── style.css           核心 UI 样式、布局、年龄段背景渐变
│   ├── cards.css           6 种卡牌类型样式与配色
│   └── animations.css      卡牌发牌/移除/粒子/震屏等动画
└── js/
    ├── utils.js            工具函数（随机、通知、粒子、阶段判断）
    ├── gameState.js        游戏状态管理（年龄、精力、属性、回合）
    ├── cards.js            卡牌数据结构与 DOM 渲染
    ├── events.js           115+ 事件卡数据库 + 深度过滤 + 动态文本
    ├── chains.js           事件链系统（延迟触发、因果链条、回忆系统）
    ├── dreams.js           梦想系统（进度、衰减、完成、放弃）
    ├── bonds.js            羁绊系统（亲密度、被动效果、事件生成）
    ├── attributes.js       属性系统与雷达图绘制
    ├── ui.js               界面渲染、选择弹窗、风险修正、条件选项
    ├── dragDrop.js         拖拽交互（卡牌执行/丢弃）
    ├── review.js           结局回顾（走马灯、统计、标签、总结）
    ├── main.js             主循环：标题 → 出生 → 回合 → 结局
    └── eventTemplates.js   事件编写模板参考（不参与运行）
```

脚本加载顺序（`index.html` 中 `<script>` 标签顺序）确保依赖在前：
```
utils → gameState → cards → events → chains → dreams → bonds → attributes → ui → dragDrop → review → main
```

---

## 三、模块依赖图

```
main.js (入口, 游戏循环)
  ├── GameState      (状态中心, 被所有模块读写)
  ├── EventChains    (事件链系统)
  │   ├── EventDB
  │   ├── Cards
  │   ├── GameState
  │   └── Utils
  ├── UI             (界面渲染)
  │   ├── Cards
  │   ├── DragDrop
  │   ├── Attributes
  │   ├── EventDB    (checkShowIf)
  │   ├── Bonds
  │   ├── Dreams
  │   └── GameState
  ├── EventDB        (事件数据库 + 抽卡)
  │   ├── Cards
  │   └── GameState
  ├── Dreams         (梦想进度管理)
  │   ├── GameState
  │   └── Cards
  ├── Bonds          (羁绊关系管理)
  │   ├── GameState
  │   └── Cards
  ├── Review         (结局生成)
  │   ├── GameState
  │   └── Attributes
  └── Utils          (工具函数, 无依赖)
```

---

## 四、核心游戏循环

```
每回合（= 1 年）:
  1. 🔗 链条检查 → EventChains 扫描 flags，将新触发的链条加入待触发队列
  2. 📅 定时事件 → 检查待触发队列，到期的事件注入本回合
  3. 🌅 回忆生成 → 60岁后有概率生成回忆卡（引用真实日记）
  4. 🃏 抽卡阶段 → 从事件池抽取 N 张事件卡（深度过滤：flags/bonds/status/resources/dreams/experience）
  5. 🤝 羁绊事件 → 每个羁绊 25% 概率生成互动事件
  6. ⚡ 分配阶段 → 玩家用有限精力选择要做的事
  7. 🔀 结算阶段 → 选中事件改变属性、产出卡牌、设置 flags、推进链条
  8. 📖 日记阶段 → 自动记录本年发生的重要事件
  9. ▶ 结束本年 → 梦想衰减、羁绊变化、属性自然变动 → 循环
```

对应代码流程:

```
Game.startTurn()
  ├── EventChains.checkTriggers(age, flags)       // 扫描链条
  ├── EventChains.getScheduledEvents(age)          // 到期事件
  ├── EventChains.generateMemoryEvents(age)        // 回忆卡
  ├── EventDB.drawEvents(age)                      // 抽卡（含深度过滤+动态文本）
  ├── Bonds.generateBondEvents()                   // 羁绊事件
  ├── GameState.eventCards = [...合并所有事件]
  ├── UI.renderBoard()
  └── processForcedEvents()                        // 自动弹出 0EP 强制事件

[玩家交互：点击事件卡 → 弹窗选择 → UI.executeChoice()]

Game.endTurn()
  ├── Dreams.endTurnDecay()                        // 梦想衰减
  ├── Bonds.endTurnProcess()                       // 羁绊衰减+被动效果
  ├── Game.naturalChanges()                        // 属性自然变化
  ├── GameState.advanceTurn()                      // 年龄+1, 重算精力, 状态倒计时
  └── Game.startTurn() 或 Game.endGame()
```

---

## 五、画面流程

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 标题画面  │ →  │ 出生选择  │ →  │ 游戏主界面 │ →  │ 人生回顾  │
│ title    │    │ birth    │    │ game     │    │ review   │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                                     ↑  ↓
                                  回合循环 ×80
```

---

## 六、游戏状态 (`gameState.js`)

### 6.1 完整数据结构

```javascript
GameState = {
  // --- 时间 ---
  age: 0,               // 当前年龄 (0-80)
  maxAge: 80,            // 最大年龄
  turn: 0,               // 当前回合数

  // --- 精力 ---
  energy: 3,             // 当前精力
  maxEnergy: 3,          // 本回合最大精力

  // --- 六维核心属性 (0-100) ---
  attributes: {
    knowledge: 10,       // 知识 📚 — 解锁高知识需求事件
    creativity: 10,      // 创造力 🎨 — 触发艺术/创业事件
    wealth: 10,          // 财富 💰 — 购房、旅行等前置
    health: 80,          // 健康 ❤️ — ≤0 提前死亡，影响精力
    social: 10,          // 社交 👥 — 解锁关系类事件
    happiness: 60        // 幸福感 😊 — 影响结局评价
  },

  // --- 三个隐藏属性 ---
  hidden: {
    luck: 50,            // 运气 🍀 — 降低风险概率 (每点 -0.2%)
    experience: 0,       // 阅历 📜 — 每年+1，降低风险 (每点 -0.1%)
    fame: 0              // 名声 ⭐ — 特定事件积累
  },

  // --- 出生配置 ---
  birthFamily: 'ordinary',     // 'ordinary'|'wealthy'|'poor'|'single'
  birthPersonality: 'balanced', // 'balanced'|'curious'|'social'|'creative'

  // --- 卡牌区域 ---
  permanentCards: [],    // 常驻区：身份卡 + 羁绊卡（不可丢弃）
  holdingCards: [],      // 持有区：资源卡 + 梦想卡（跨回合保留）
  eventCards: [],        // 事件区：本回合抽到的事件卡（回合结束清除）
  statusCards: [],       // 状态栏：临时状态（有倒计时）

  // --- 追踪 ---
  activeDreams: [],      // 进行中的梦想引用
  diary: [],             // 日记 [{ age, text, important }]
  keyMoments: [],        // 关键时刻 [{ age, text }] (important=true 的日记)
  flags: {},             // 生命标记 { flagName: true } — 事件链条的核心
  usedEvents: Set(),     // 已触发事件 ID（防重复）
  scheduledEvents: []    // 链条系统的定时事件
}
```

### 6.2 核心方法

| 方法 | 签名 | 说明 |
|------|------|------|
| `init` | `(family, personality)` | 初始化新游戏，应用出生加成 |
| `calculateEnergy` | `()` | 根据年龄+状态计算本回合精力上限 |
| `hasStatus` | `(statusId) → boolean` | 检查是否有某状态 |
| `modifyAttr` | `(attr, delta)` | 修改属性（自动 clamp 0-100） |
| `applyEffects` | `({attr: ±n})` | 批量应用属性变化 |
| `spendEnergy` | `(amount) → boolean` | 消耗精力，不足返回 false |
| `addDiary` | `(text, important)` | 写入日记（important 同时加入 keyMoments） |
| `setFlag` | `(key, value=true)` | 设置标记（驱动事件链条） |
| `getFlag` | `(key) → any` | 读取标记 |
| `isAlive` | `() → boolean` | health > 0 且 age ≤ 80 |
| `advanceTurn` | `()` | 年龄+1、精力重算、状态倒计时、老年健康衰减 |

### 6.3 出生加成

| 家庭 | 属性修正 | 特殊标记 |
|------|---------|---------|
| 普通 ordinary | 无 | — |
| 富裕 wealthy | wealth=40, knowledge=15 | — |
| 清贫 poor | wealth=0, health=70, luck=40 | `poor_family_origin` flag |
| 单亲 single | social=5, happiness=45, experience=5 | — |

| 性格 | 属性修正 |
|------|---------|
| 均衡 balanced | 无 |
| 好奇 curious | knowledge+10, creativity+5 |
| 社交 social | social+15, happiness+5 |
| 创意 creative | creativity+15, knowledge+5 |

---

## 七、卡牌系统 (`cards.js`)

### 7.1 六种卡牌类型

| 类型 | 色系 | 场景 | 持久性 |
|------|------|------|--------|
| 身份卡 Identity | 🟡 金色 | 常驻区，唯一 | 永久 |
| 事件卡 Event | 🔵 蓝色 | 事件区，每回合刷新 | 回合结束清除 |
| 资源卡 Resource | 🟢 绿色 | 持有区 | 永久（可手动丢弃） |
| 梦想卡 Dream | 🟣 紫色 | 持有区 | 完成/放弃后消失 |
| 羁绊卡 Bond | 🔴 红色 | 常驻区 | 亲密度归零断裂 |
| 状态卡 Status | ⚪ 灰色 | 状态栏 | duration 倒计时结束消失 |

### 7.2 完整卡牌数据结构

**事件卡** — 核心交互载体：
```javascript
{
  id: 'gaokao_a1b2',        // 唯一 ID (eventId + UUID)
  eventId: 'gaokao',        // 原始事件 ID
  type: 'event',
  name: string | Function,   // 支持动态文本 (state) => string
  icon: '📝',
  description: string | Function,
  energyCost: 3,             // 精力消耗 0-3
  choices: Choice[],         // 选项列表
  forceEvent: true,          // 是否强制（不可跳过）
  keepable: false
}
```

**羁绊卡** — 人际关系：
```javascript
{
  id: 'bond_lover_x1y2',
  bondId: 'lover',           // 关系类型标识
  type: 'bond',
  name: '爱人',
  icon: '❤️',
  intimacy: 75,              // 亲密度 0-100
  bondType: 'lover',         // 自动推断: family/child/lover/mentor/pet/friend
  bondStatus: '健康',
  expiryIdle: 0,             // 未互动回合数
  draggable: false
}
```

**梦想卡** — 长线目标：
```javascript
{
  id: 'painter_c3d4',
  dreamId: 'painter',
  type: 'dream',
  name: '成为画家',
  icon: '🎨',
  progress: 0,               // 进度 0-100
  difficulty: 60,             // 难度 0-100
  consecutiveIdle: 0,         // 连续未投入回合数
  draggable: true
}
```

**资源卡** — 持久资产：
```javascript
{
  id: 'diploma_good_e5f6',
  resourceId: 'diploma_good',
  type: 'resource',
  name: '重点大学',
  icon: '🎓',
  value: '985',
  draggable: true
}
```

**状态卡** — 临时效果：
```javascript
{
  id: 'anxiety_g7h8',
  statusId: 'anxiety',
  type: 'status',
  name: '焦虑',
  icon: '😰',
  description: '心里总是不安',
  duration: 3                // 剩余回合数，每回合 -1
}
```

### 7.3 核心方法

| 方法 | 说明 |
|------|------|
| `createEventCard(eventData)` | 事件数据 → 事件卡（保留动态函数） |
| `render(cardData)` → HTMLElement | 构建 DOM 元素（支持动态 name/description） |
| `addResource(id, name, icon, value)` | 创建并加入 holdingCards |
| `addStatus(id, name, icon, desc, duration)` | 创建并加入 statusCards（防重复） |
| `findCard(cardId)` | 在所有区域搜索 |
| `removeCard(cardId)` | 从所有区域移除 |

### 7.4 渲染规则

- **事件卡**: 图标、名称、描述截取前30字、精力徽章、强制事件 `!` 标记
- **身份卡**: 六维属性 + 图标 + 数值
- **梦想卡**: 进度百分比 + 进度条
- **羁绊卡**: 亲密度心形条 (♥♡ 10格)
- **状态卡**: 描述截取前25字 + 剩余年数

---

## 八、事件系统 (`events.js`)

### 8.1 事件数据结构（完整字段）

```javascript
{
  // ========== 标识 ==========
  id: string,                    // 唯一标识 (snake_case)
  name: string | Function,       // 事件名 (支持动态: (state) => string)
  icon: string,                  // Emoji 图标
  description: string | Function,// 事件描述 (支持动态)

  // ========== 触发条件 ==========
  ageRange: [min, max],          // 触发年龄区间
  energyCost: 0-3,               // 精力消耗
  probability: 0-1,              // 出现概率
  forceEvent: boolean,           // 强制事件（不可跳过）
  repeatable: boolean,           // 可重复触发

  // ========== 深度前置条件（全部满足才出现）==========
  requirements: { attr: min },   // 主属性门槛
  requireFlags: [string],        // 必须有这些 flag
  excludeFlags: [string],        // 不能有这些 flag
  requireBonds: [string],        // 必须有这些羁绊
  excludeBonds: [string],        // 不能有这些羁绊
  requireStatus: [string],       // 必须有这些状态
  excludeStatus: [string],       // 不能有这些状态
  requireResources: [string],    // 必须有这些资源
  requireDreams: [string],       // 必须有进行中梦想
  minExperience: number,         // 隐藏阅历门槛

  // ========== 选项 ==========
  choices: [Choice]
}
```

### 8.2 选项数据结构（完整字段）

```javascript
{
  // --- 必填 ---
  text: string,                  // 选项按钮文字
  effects: { attr: ±n },         // 基础属性变化

  // --- 风险机制 ---
  riskChance: 0-1,               // 失败概率 (受运气/阅历修正)
  risk: { attr: ±n, desc: '...' },  // 失败时效果 + 描述
  successEffects: { attr: ±n },  // 成功时额外效果

  // --- 显示条件 ---
  showIf: {                      // 满足才显示此选项
    flag, excludeFlag,           //   flag 检查
    bond, status, resource,      //   卡牌检查
    minWealth, minKnowledge,     //   属性门槛
    minHealth, minSocial
  },
  requirements: { attr: min },   // 属性门槛

  // --- 状态变更 ---
  setFlag: string,               // 设置一个 flag
  setFlags: [string],            // 设置多个 flags
  successSetFlag: string,        // 成功时设 flag
  riskSetFlag: string,           // 失败时设 flag

  // --- 创建卡牌（仅成功时生效）---
  addBond: { id, name, icon, intimacy },
  modifyBond: { id, intimacy: ±n },
  removeBond: string,
  addDream: { id, name, icon, difficulty },
  addResource: { id, name, icon, value },
  addStatus: { id, name, icon, desc, duration },  // 无论成败都生效
}
```

### 8.3 事件过滤流程 (`getAvailableEvents`)

```
输入: age
  ↓ 年龄范围过滤 (ageRange)
  ↓ 已使用过滤 (usedEvents + repeatable)
  ↓ 主属性门槛 (requirements)
  ↓ Flag 检查 (requireFlags / excludeFlags)
  ↓ 羁绊检查 (requireBonds / excludeBonds)
  ↓ 状态检查 (requireStatus / excludeStatus)
  ↓ 资源检查 (requireResources)
  ↓ 梦想检查 (requireDreams)
  ↓ 阅历门槛 (minExperience)
输出: 可用事件列表
```

### 8.4 抽卡流程 (`drawEvents`)

```
可用事件
  ↓ 分离强制事件 (forceEvent=true) 和可选事件
  ↓ 按 probability 概率过滤
  ↓ 可选事件随机选 N 张 (N 由年龄段决定)
  ↓ 合并强制 + 可选
  ↓ 标记已使用
  ↓ 创建动态事件卡 (解析函数文本 + 过滤 showIf 选项)
输出: 事件卡列表
```

### 8.5 动态文本解析 (`createDynamicEventCard`)

如果事件的 `name` 或 `description` 是函数，在创建卡片时调用 `fn(GameState)` 获取字符串。同时过滤 `showIf` 不满足的选项，确保至少有一个兜底选项。

### 8.6 事件池分布（115+ 事件）

| 分类 | 数量 | 代表事件 |
|------|------|----------|
| 童年 (0-6) | ~8 | 交朋友、睡前故事、第一天上学、看星星 |
| 少年 (7-17) | ~12 | 考试、知心好友、初恋、文理分科、校园欺凌 |
| 青年 (18-30) | ~14 | 高考(通用/理科/文科/艺考)、大学、初入职场、创业 |
| 壮年 (31-50) | ~12 | 结婚、买房、生子、升职、中年危机、裁员 |
| 中年 (51-65) | ~8 | 体检、孩子独立、退休规划、亲人离世 |
| 老年 (66-80) | ~8 | 退休生活、老友重逢、人生感悟、传承 |
| 跨年龄 | ~10 | 意外之财、灵感、读书、志愿、灾害 |
| 教育链条 | ~12 | 理科高考、奖学金、实验室、论文、工厂打工、自学 |
| 职业链条 | ~12 | 办公室政治、晋升、996、公务员、灰色地带、创业后续 |
| 感情链条 | ~10 | 新婚、催生、七年之痒、离婚后续、老来伴 |
| 家庭链条 | ~8 | 子女成长全线、父母生病、照顾vs工作 |
| 健康链条 | ~6 | 中年体检、健康馈赠、病情恶化/康复 |
| 梦想链条 | ~8 | 画展、签售、帝国、演出、童年梦想 |
| 回忆链条 | ~6 | 回忆青春、事业、爱情、感恩、知足 |

---

## 九、事件链系统 (`chains.js`)

### 9.1 核心概念

**问题**: flags 被大量设置但从未被读取，事件之间完全独立。15岁选文科和选理科，对后续人生毫无影响。

**解决**: 链条系统在 flag 被设置后，延迟 N 年自动注入后续事件，形成因果链条。

### 9.2 数据结构

**链条规则:**
```javascript
{
  trigger: { flag: 'science_track' },  // 触发条件（flag/bond/status）
  delay: [2, 3],                        // 延迟 2-3 年（随机）
  eventId: 'science_gaokao'             // 固定触发的事件 ID
  // 或 events: ['a', 'b', 'c']        // 随机触发列表中的一个
}
```

**待触发事件:**
```javascript
{
  eventId: string,       // 要触发的事件 ID
  triggerAtAge: number,  // 在几岁触发
  chainId: string        // 所属链条名 (education/career/relationship/family/health/dream)
}
```

### 9.3 六大链条

**教育链:**
```
science_track ──(2-3年)──→ science_gaokao
arts_track ──(2-3年)──→ arts_gaokao
art_track ──(2-3年)──→ art_gaokao
good_university ──(1-2年)──→ campus_research 或 scholarship_chance
normal_university ──(1-2年)──→ campus_life_ordinary 或 part_time_job
no_college ──(0-1年)──→ factory_work 或 self_taught_start
graduate_study ──(2-3年)──→ thesis_pressure 或 academic_opportunity
```

**职业链:**
```
corporate ──(3-5年)──→ corporate_politics / corporate_promotion_chance / burnout_996
civil_servant ──(3-5年)──→ civil_servant_stable / grey_area_test
startup_success ──(2-4年)──→ media_interview / second_startup_idea
startup_fail ──(1-2年)──→ debt_crisis / restart_courage
factory_worker ──(2-4年)──→ factory_promotion / self_taught_breakthrough
```

**感情链:**
```
married ──(1-3年)──→ newlywed_life / family_pressure_child
divorced ──(2-4年)──→ single_life_freedom / second_love_chance
has_child ──(3-6年)──→ child_first_words / parenting_dilemma
has_child ──(12-16年)──→ child_rebel_age / child_gaokao
has_child ──(20-25年)──→ child_marriage / child_career_worry
```

**家庭链:**
```
parent_sick ──(1-3年)──→ care_vs_work / parent_farewell
poor_family_origin ──(5-10年)──→ poverty_drive / inferiority_shadow
```

**健康链:**
```
health_neglect ──(5-10年)──→ midlife_health_issue
health_conscious ──(10-20年)──→ healthy_aging
serious_illness_diagnosed ──(2-5年)──→ illness_worsen / illness_recovery
```

**梦想链:**
```
dream_painter_complete ──(1-3年)──→ painter_exhibition
dream_write_book_complete ──(1-3年)──→ book_signing
dream_entrepreneur_complete ──(2-4年)──→ business_empire
dream_musician_complete ──(1-2年)──→ music_performance
```

### 9.4 总链条因果图

```
童年兴趣 ──→ 少年天赋 ──→ 文理分科 ──┬→ 理科高考 → 理工大学 → 研发/IT/医学线
                                      ├→ 文科高考 → 文科大学 → 教师/媒体/公务员线
                                      ├→ 艺考 → 艺术院校 → 画家/音乐/设计线
                                      └→ 放弃 → 打工/自学 → 草根逆袭线

初恋(少年) ──→ 大学恋爱 ──→ 毕业分手/继续 ──→ 结婚 ──→ 婚姻事件 ──→ 子女事件
                                                                      ↓
校园欺凌 ──→ 焦虑状态 ──→ 青年社交困难 ──→ 克服/加重        子女叛逆 → 理解父母

创业失败 ──→ 负债 ──→ 东山再起/安于现状
创业成功 ──→ 媒体采访 ──→ 二次创业/享受成果

父母健在 ──→ 逐渐老去 ──→ 生病 ──→ 照顾/无力 ──→ 离世 ──→ 老年回忆
健康忽视 ──→ 中年查出问题 ──→ 老年恶化
健康重视 ──→ 中年无事 ──→ 老年依然健朗

梦想进行中 ──→ 加速事件/阻碍事件 ──→ 完成后续/放弃遗憾

60岁+ 回忆卡 ──→ 回顾当年选择 ──→ 释然/遗憾 ──→ 影响最终幸福感
```

### 9.5 回忆系统

60岁后每年 20% 概率从 `diary` 中抽取一条重要记录，生成回忆事件。根据日记内容关键词（高考/恋/婚/工作/父母）匹配不同类别模板：

| 类别 | 触发关键词 | 事件风格 |
|------|-----------|---------|
| 教育回忆 | 高考/分科/大学 | 往事浮现 🌅 |
| 感情回忆 | 恋/婚/爱人/离婚 | 旧照片 📷 |
| 事业回忆 | 工作/创业/职/裁员 | 老同事联系 📱 |
| 家庭回忆 | 父/母/孩子/家人 | 梦见往事 🌙 |
| 通用回忆 | 其他 | 回忆涌上心头 🍂 |

### 9.6 核心方法

| 方法 | 说明 |
|------|------|
| `init()` | 重置链条状态（新游戏开始调用） |
| `checkTriggers(age, flags)` | 扫描所有链条规则，将新满足条件的事件加入延迟队列 |
| `getScheduledEvents(age)` | 取出本回合到期的事件，转换为事件卡 |
| `generateMemoryEvents(age)` | 60岁后生成回忆事件 |
| `getSaveData()` / `loadSaveData()` | 存档/读档接口 |

---

## 十、精力系统

### 10.1 基础精力（按年龄段）

| 年龄段 | EP 范围 |
|--------|---------|
| 童年 0-6 | 2-3 |
| 少年 7-17 | 4-5 |
| 青年 18-30 | 6-7 |
| 壮年 31-50 | 5-6 |
| 中年 51-65 | 4-5 |
| 老年 66-80 | 2-3 |

### 10.2 精力修正

| 条件 | 修正 |
|------|------|
| 健康 ≥ 70 | +1 EP |
| `anxiety` 状态 | -1 EP |
| `inspiration` 状态 | +2 EP |
| `serious_illness` 状态 | -2 EP |

最终精力下限为 1（`Math.max(1, base)`）。

### 10.3 事件消耗

| EP | 含义 |
|----|------|
| 0 | 强制事件（自动弹出） |
| 1 | 日常小事 |
| 2 | 重要决策 |
| 3 | 人生大事 |

---

## 十一、风险系统

### 11.1 风险计算公式

```
实际风险 = riskChance - luck × 0.002 - experience × 0.001
实际风险 = clamp(实际风险, 0.05, 0.95)
```

**示例**: 基础风险 40%，运气 50，阅历 30：
```
实际风险 = 0.40 - 50×0.002 - 30×0.001 = 0.40 - 0.10 - 0.03 = 0.27 (27%)
```

### 11.2 结果分支

```
掷骰 < 实际风险？
  ├── 是 (失败):
  │   ├── 应用 risk.effects (属性损失)
  │   ├── 显示 risk.desc (失败描述)
  │   ├── 屏幕震动 + 负面通知
  │   ├── 设置 riskSetFlag (如有)
  │   └── 不执行 addBond/addDream/addResource/successEffects
  │
  └── 否 (成功):
      ├── 应用 effects (基础效果)
      ├── 应用 successEffects (额外奖励)
      ├── 设置 successSetFlag (如有)
      ├── 执行 addBond/addDream/addResource
      └── 显示粒子特效 ✨
```

**始终执行**（无论成败）：`addStatus`、`modifyBond`、`removeBond`、`setFlag`、`setFlags`

---

## 十二、条件选项系统

### 12.1 showIf 字段

选项可以有 `showIf` 条件，不满足则不显示该选项：

```javascript
showIf: {
  flag: 'married',           // 必须有此 flag
  excludeFlag: 'divorced',   // 不能有此 flag
  bond: 'lover',             // 必须有此羁绊
  status: 'anxiety',         // 必须有此状态
  resource: 'diploma',       // 必须有此资源
  minWealth: 40,             // 财富 ≥ 40
  minKnowledge: 30,          // 知识 ≥ 30
  minHealth: 50,             // 健康 ≥ 50
  minSocial: 25              // 社交 ≥ 25
}
```

### 12.2 兜底机制

如果所有选项都被过滤掉，自动添加一个兜底选项：
```javascript
{ text: '顺其自然', effects: {}, newCards: [] }
```

---

## 十三、梦想系统 (`dreams.js`)

### 13.1 生命周期

```
事件触发创建 → 每回合可投入 EP → 进度增长 → 连续3回合不投入则衰减 → 完成/放弃
```

### 13.2 进度公式

```
每 EP 推进 = max(5, 30 - difficulty × 0.25) × bonus

bonus 计算:
  画家 + 拥有美术用品资源 → ×1.5
  写书 + 拥有学历资源 → ×1.3
  创业 + 拥有存款资源 → ×1.3
  环游世界 + 拥有存款资源 → ×1.2
  知识 ≥ 60 → ×1.1
  创造力 ≥ 60 → ×1.1
```

**难度-速度对照表:**

| 难度 | 每EP进度(无加成) | 完成所需EP |
|------|-----------------|-----------|
| 30 | 22.5% | ~5 EP |
| 50 | 17.5% | ~6 EP |
| 60 | 15% | ~7 EP |
| 70 | 12.5% | ~8 EP |
| 95 | 6.25% | ~16 EP |

### 13.3 梦想列表

| 梦想 | 难度 | 完成奖励 |
|------|------|---------|
| 想当宇航员 astronaut | 95 | knowledge+30, fame+20, happiness+25 |
| 成为画家 painter | 60 | creativity+30, happiness+20, fame+10 |
| 学一门乐器 musician | 50 | creativity+25, happiness+20, social+10 |
| 写一本书 write_book | 55 | creativity+20, knowledge+15, fame+15, happiness+15 |
| 创业成功 entrepreneur | 70 | wealth+30, fame+15, creativity+10 |
| 环游世界 travel_world | 50 | happiness+25, creativity+15, knowledge+10 |
| 养一只狗 pet | 30 | happiness+15, social+5 |
| 写回忆录 memoir | 40 | creativity+15, happiness+15, social+10 |
| 默认 (未列出的) | — | happiness+15, creativity+10 |

完成时自动设置 flag: `dream_{id}_complete` → 触发梦想链条后续事件。

### 13.4 衰减与放弃

- **衰减**: 连续 3 回合不投入 → 每回合进度 -10
- **放弃**: 生成 `遗憾` 状态卡（永久），进度 >50% 的放弃记入重要日记

### 13.5 核心方法

| 方法 | 说明 |
|------|------|
| `createDream(id, name, icon, difficulty)` | 创建梦想卡（防重复） |
| `invest(dreamId, ep)` | 投入精力推进进度 |
| `getBonus(dreamId)` | 计算资源/属性加成倍率 |
| `completeDream(dream)` | 完成奖励 + 设置 flag + 通知 |
| `endTurnDecay()` | 回合结束衰减检查 |
| `abandon(dreamId)` | 放弃梦想 + 添加遗憾状态 |

---

## 十四、羁绊系统 (`bonds.js`)

### 14.1 关系类型

| 类型 | ID 推断规则 | 被动效果 | 消失条件 |
|------|------------|---------|---------|
| family 家人 | father/mother/sibling | 幼年时 happiness+1 (亲密>40) | 永不自然消失 |
| child 子女 | child/grandchild | happiness+1 (亲密>50) | 永不自然消失 |
| lover 爱人 | lover/first_love/college_lover | 亲密>60: happiness+2; <30: happiness-1 | 亲密归零 |
| friend 友人 | 其他所有 | social+1 (亲密>50) | 闲置>5回合 且 亲密<30 |
| pet 宠物 | pet | happiness+1 | 12回合后死亡 |
| mentor 导师 | mentor | 无 | 不自动消失 |

### 14.2 亲密度机制

- **自然衰减**: 每回合 -3
- **事件修改**: `modifyBond: { id, intimacy: ±n }`
- **归零断裂**: 亲密度 ≤ 0 自动移除，高亲密断裂添加「思念」状态

### 14.3 羁绊触发事件

每回合每个羁绊有 25% 概率生成互动事件：

| 触发条件 | 事件 |
|---------|------|
| 母亲 + 年龄>50 + 20%概率 | 妈妈打来电话 📞 |
| 子女 + 年龄>50 + 20%概率 | 孩子回来了 🏠 |
| 爱人 + 亲密<40 + 30%概率 | 感情危机 💔 |

### 14.4 核心方法

| 方法 | 说明 |
|------|------|
| `addBond(bondId, name, icon, intimacy)` | 添加羁绊（防重复，重复则+10亲密） |
| `modifyIntimacy(bondId, delta)` | 修改亲密度（归零触发断裂） |
| `removeBond(bondId)` | 移除羁绊 + 日记 + 思念状态 |
| `endTurnProcess()` | 自然衰减 + 被动效果 + 自动断裂检查 |
| `generateBondEvents()` | 生成本回合羁绊互动事件 |

---

## 十五、属性系统 (`attributes.js`)

### 15.1 属性定义

| 属性 | 英文 | 图标 | 颜色 | 影响 |
|------|------|------|------|------|
| 知识 | knowledge | 📚 | #3498db | 解锁高知识事件 |
| 创造力 | creativity | 🎨 | #9b59b6 | 艺术/创业事件 |
| 财富 | wealth | 💰 | #f1c40f | 购房/旅行前置 |
| 健康 | health | ❤️ | #e74c3c | ≤0 死亡，影响精力 |
| 社交 | social | 👥 | #2ecc71 | 关系类事件 |
| 幸福感 | happiness | 😊 | #e67e22 | 结局评价 |

隐藏属性:
| 属性 | 图标 | 说明 |
|------|------|------|
| 运气 luck | 🍀 | 降低风险 (每点 -0.2%) |
| 阅历 experience | 📜 | 每年+1，降低风险 (每点 -0.1%) |
| 名声 fame | ⭐ | 特定事件积累 |

### 15.2 自然变化（每回合）

```
幸福感 > 55 → -1 (回归50)
幸福感 < 45 → +1 (回归50)
年龄 > 50 → 健康 -1
年龄 > 60 → 健康额外 -1~3
阅历 → +1 (上限100)
```

### 15.3 雷达图

Canvas 2D 绘制六轴雷达图：
- 5层同心圆网格 (20%/40%/60%/80%/100%)
- 6条径向轴线
- 蓝色填充多边形连接属性值
- 各属性颜色圆点
- 游戏中 300px，结局 350px

---

## 十六、UI 系统 (`ui.js`)

### 16.1 主界面布局

```
┌───────────────── 顶栏 ─────────────────┐
│  年龄 | 精力条 | 回合数 | 属性/日记按钮  │
├────────────────────────────────────────┤
│  常驻区: 身份卡 + 羁绊卡               │
│  持有区: 资源卡 + 梦想卡               │
│  ─ ─ ─ ─ 📬 本年事件分隔线 ─ ─ ─ ─   │
│  事件区: 本回合抽到的事件卡             │
│  底部: 🗑️垃圾区 + ▶结束本年按钮       │
└────────────────────────────────────────┘
状态栏浮动显示
```

### 16.2 选择弹窗流程

```
点击事件卡
  → showEventChoice(card)
    → 解析动态文本 (name/description 若为函数则调用)
    → 过滤 showIf 不满足的选项
    → 确保至少有一个兜底选项
    → 渲染选项按钮 (效果预览 + 风险提示 + 精力消耗)
    → 禁用精力不足的选项
    → 非强制事件显示「放弃」按钮
```

### 16.3 选择执行流程 (`executeChoice`)

```
1. 扣除精力 (不足则中断)
2. 风险判定 (运气+阅历修正)
3. 失败分支: 应用 risk.effects + 震屏 + riskSetFlag
4. 成功分支: 应用 effects + successEffects + 粒子 + successSetFlag
5. 成功时创建卡牌: addBond/addDream/addResource
6. 始终执行: addStatus/modifyBond/removeBond/setFlag/setFlags
7. 移除事件卡, 刷新界面
```

### 16.4 核心方法

| 方法 | 说明 |
|------|------|
| `showScreen(screenId)` | 切换画面 |
| `updateTopBar()` | 刷新顶栏 (年龄/精力/回合) |
| `renderBoard()` | 渲染所有卡牌区域 + 状态栏 |
| `showEventChoice(card)` | 事件选择弹窗（支持动态文本+条件选项） |
| `executeChoice(card, choice)` | 执行选择（风险修正+全状态变更） |
| `showDreamAction(card)` | 梦想投入/放弃弹窗 |
| `discardEvent(card)` | 丢弃事件卡（强制事件禁止） |

---

## 十七、拖拽系统 (`dragDrop.js`)

### 17.1 拖放区域

| 区域 | 元素 | 行为 |
|------|------|------|
| 垃圾区 | #discard-area | 事件卡→丢弃; 梦想卡→放弃; 其他→无效 |
| 常驻区 | #permanent-zone | 事件卡→弹出选择弹窗; 其他→无效 |
| 持有区 | #holding-zone | 仅视觉重排 |

### 17.2 不可拖拽

- 身份卡 (`draggable: false`)
- 羁绊卡 (`draggable: false`)

---

## 十八、结局系统 (`review.js`)

### 18.1 触发条件

- 年龄达到 80 岁
- 或健康值 ≤ 0（提前结束）

### 18.2 回顾内容

| 模块 | 说明 |
|------|------|
| 📜 人生走马灯 | 按时间线展示 keyMoments（去重+排序） |
| 📊 人生档案 | 存活年数/梦想完成数/关系数/最幸福年/最艰难年/最突出品质 |
| 🏷️ 人生标签 | 根据属性和 flags 自动生成成就标签 |
| 📈 雷达图 | 最终六维属性可视化 |
| 💬 一句话总结 | 根据属性倾向生成人生评语 |

### 18.3 标签生成规则

| 条件 | 标签 |
|------|------|
| knowledge ≥ 70 | 终身学习者 |
| knowledge ≥ 90 | 学识渊博 |
| creativity ≥ 70 | 创意灵魂 |
| dream_painter_complete | 画家 |
| dream_musician_complete | 音乐家 |
| dream_write_book_complete | 作家 |
| wealth ≥ 70 | 财务自由 |
| wealth ≤ 20 | 淡泊名利 |
| social ≥ 70 | 人缘极好 |
| married flag | 好伴侣 |
| has_child flag | 好父母 |
| health ≥ 60 且 age ≥ 70 | 健康长寿 |
| happiness ≥ 70 | 幸福的人 |
| happiness ≤ 30 | 孤独的灵魂 |
| dream_travel_world_complete | 环游世界 |
| dream_entrepreneur_complete | 创业者 |
| fame ≥ 50 | 小有名气 |
| experience ≥ 80 | 阅历丰富 |
| 遗憾状态 ≥ 3个 | 满怀遗憾 |
| age ≥ 70 且无遗憾 | 无怨无悔 |
| 无其他标签 | 平凡的一生 |
| happiness ≥ 50 且 social ≥ 40 | 平凡但充实 |

### 18.4 一句话总结规则

优先级从高到低:
1. happiness≥70 且 social≥50 → "被爱包围的一生"
2. creativity≥70 → "充满创造力的一生"
3. knowledge≥70 → "追求真知的一生"
4. wealth≥70 → "物质丰盈的一生"
5. happiness≤30 → "并不轻松的一生"
6. social≥70 → "被朋友和家人环绕的一生"
7. 默认 → "平凡而真实的一生"

---

## 十九、年龄段背景渐变

| 阶段 | 年龄 | 色调 | 意象 |
|------|------|------|------|
| 童年 | 0-6 | `#ffecd2 → #fcb69f` | 暖橙晨光 |
| 少年 | 7-17 | `#a8edea → #fed6e3` | 青粉春天 |
| 青年 | 18-30 | `#fbc2eb → #a6c1ee` | 粉蓝正午 |
| 壮年 | 31-50 | `#d4fc79 → #96e6a1` | 黄绿盛夏 |
| 中年 | 51-65 | `#fda085 → #f6d365` | 橙黄夕阳 |
| 老年 | 66-80 | `#a18cd1 → #fbc2eb → #667eea` | 紫蓝星夜 |

---

## 二十、关键数值常量

| 常量 | 值 | 用途 |
|------|-----|------|
| maxAge | 80 | 游戏结束年龄 |
| 属性范围 | 0-100 | 所有属性 clamp 范围 |
| 精力下限 | 1 | 最低精力保证 |
| 风险下限 | 5% | 任何选择都有最低失败率 |
| 风险上限 | 95% | 任何选择都有最低成功率 |
| 运气系数 | 0.002/点 | 每点运气降低风险 0.2% |
| 阅历系数 | 0.001/点 | 每点阅历降低风险 0.1% |
| 羁绊衰减 | -3/回合 | 每回合亲密度自然下降 |
| 梦想衰减阈值 | 3回合 | 连续3回合不投入开始衰减 |
| 梦想衰减速度 | -10/回合 | 闲置后每回合进度下降 |
| 宠物寿命 | 12回合 | 闲置上限 |
| 友人淡出 | 闲置>5 且 亲密<30 | 自动断裂条件 |
| 回忆概率 | 20%/年 | 60岁后每年 |
| 羁绊事件概率 | 25%/羁绊/回合 | 每回合每个羁绊 |

---

## 二十一、Flag 全清单

### 教育类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `science_track` | arts_vs_science | 选了理科 |
| `arts_track` | arts_vs_science | 选了文科 |
| `art_track` | arts_vs_science | 选了艺术 |
| `good_university` | gaokao 系列 | 好大学 (985) |
| `normal_university` | gaokao 系列 | 普通大学 |
| `no_college` | gaokao 系列 | 没上大学 |
| `art_school` | art_gaokao | 艺术院校 |
| `graduate_study` | first_job | 考研/读研 |
| `research_path` | campus_research | 走科研路线 |
| `thesis_done` | thesis_pressure | 论文完成 |
| `quit_academia` | thesis_pressure | 放弃学术 |

### 职业类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `corporate` | first_job | 进大公司 |
| `corporate_manager` | corporate_promotion_chance | 升管理层 |
| `want_leave_corporate` | corporate_politics | 想离开 |
| `quit_corporate` | burnout_996 | 裸辞 |
| `civil_servant` | first_job | 公务员 |
| `civil_promoted` | civil_servant_stable | 公务员晋升 |
| `civil_clean` | grey_area_test | 清廉 |
| `civil_corrupt` | grey_area_test | 腐败 |
| `startup_success` | startup_idea (成功) | 创业成功 |
| `startup_fail` | startup_idea (失败) | 创业失败 |
| `serial_entrepreneur` | second_startup_idea | 连续创业 |
| `investor` | second_startup_idea | 做投资人 |
| `factory_worker` | factory_work | 工厂工人 |
| `factory_leader` | factory_promotion | 车间主任 |
| `self_learner` | self_taught_start / factory_work | 自学者 |
| `self_made` | self_taught_breakthrough | 草根逆袭 |
| `craftsman` | factory_work | 手艺人 |
| `comeback_kid` | restart_courage | 东山再起 |
| `went_bankrupt` | debt_crisis | 破产过 |
| `debt_struggling` | debt_crisis | 在还债 |

### 感情类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `married` | marriage | 已婚 |
| `divorced` | marriage_test | 离异 |
| `second_marriage` | second_love_chance | 二婚 |
| `dink` | family_pressure_child | 丁克 |
| `want_child` | family_pressure_child | 想要孩子 |

### 家庭类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `has_child` | have_child | 有孩子 |
| `parent_sick` | parents_getting_sick | 父母生病 |
| `poor_family_origin` | 出生选「清贫家庭」 | 清贫出身 |
| `helped_child_career` | child_career_worry | 帮孩子找工作 |

### 健康类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `health_neglect` | burnout_996 | 忽视健康 |
| `health_conscious` | midlife_health_issue / exercise_habit | 注重健康 |
| `serious_illness_diagnosed` | midlife_health_issue | 确诊重疾 |

### 生活类
| Flag | 来源事件 | 说明 |
|------|---------|------|
| `own_house` | buy_house | 有房 |
| `early_retire` | retirement_plan | 提前退休 |

### 梦想完成类 (自动生成)
格式: `dream_{dreamId}_complete`

---

## 二十二、Bond ID 全清单

| ID | 显示名 | bondType | 被动效果 |
|----|--------|----------|---------|
| `father` | 爸爸 | family | 幼年 happiness+1 |
| `mother` | 妈妈 | family | 幼年 happiness+1 |
| `sibling` | 兄弟姐妹 | family | 幼年 happiness+1 |
| `child` | 孩子 | child | happiness+1 |
| `grandchild` | 孙子/孙女 | child | happiness+1 |
| `first_love` | 初恋 | lover | 亲密>60 happiness+2 |
| `college_lover` | 大学恋人 | lover | 亲密>60 happiness+2 |
| `lover` | 爱人 | lover | 亲密>60 happiness+2 |
| `bestfriend` | 好友小明 | friend | social+1 |
| `mentor` | 导师 | mentor | 无 |
| `pet` | 宠物 | pet | happiness+1 (12回合寿命) |

---

## 二十三、Status ID 全清单

### 影响精力的状态

| ID | 名称 | 精力修正 | 常见来源 |
|----|------|---------|---------|
| `anxiety` | 焦虑 | -1 | 校园欺凌、中年危机 |
| `inspiration` | 灵感迸发 | +2 | 灵感事件 |
| `serious_illness` | 重疾 | -2 | 体检不治、健康忽视 |

### 纯叙事状态

| ID | 名称 | 常见来源 |
|----|------|---------|
| `secret_crush` | 暗恋 | 初恋 |
| `burnout` | 过劳 | 996 |
| `heartbroken` | 心碎 | 离婚 |
| `nostalgia` | 怀旧 | 重拾旧梦 |
| `loneliness` | 孤独 | 离婚后续 |
| `inferiority` | 自卑 | 清贫出身 |
| `guilt` | 愧疚 | 无法照顾父母 |
| `regret_startup` | 创业遗憾 | 放弃创业 |
| `under_treatment` | 治疗中 | 中年体检 |
| `dream_doubt` | 自我怀疑 | 梦想受阻 |
| `newlywed_friction` | 新婚磨合 | 新婚事件 |
| `marriage_doubt` | 婚姻迷茫 | 七年之痒 |
| `deep_regret` | 终生遗憾 | 未见最后一面 |
| `memory_warmth` | 温暖回忆 | 家庭回忆 |
| `childhood_nostalgia` | 童心 | 童年梦想 |
| `late_regret` | 淡淡遗憾 | 通用回忆 |

---

## 二十四、事件模板速查

详细模板见 `js/eventTemplates.js`。以下为模板类型索引：

| 模板 | 适用场景 | 关键字段 |
|------|---------|---------|
| SIMPLE | 日常小事 | text + effects |
| FORCED | 人生必经 | forceEvent: true |
| RISK | 冒险/投资 | riskChance + risk + successEffects |
| BOND_CREATE | 交友/恋爱 | addBond |
| BOND_MODIFY | 吵架/和好/离世 | modifyBond / removeBond |
| DREAM | 发现梦想 | addDream |
| RESOURCE | 获得资产 | addResource |
| STATUS | 获得状态 | addStatus |
| CHAIN | 链条后续 | requireFlags + excludeFlags |
| DYNAMIC | 动态文本 | name/description 为函数 |
| CONDITIONAL | 条件选项 | choices[].showIf |
| MEMORY | 老年回忆 | 60岁+ 动态文本 |
| FULL | 集大成者 | 所有字段组合 |

---

## 二十五、人生里程碑系统

### 25.1 概念定义

**里程碑（Milestones）** 是人物一生中获得的永久成就/能力，记录那些标志性的"活过"的瞬间。区别于状态（Status）的临时性，里程碑一旦获得永久保留；区别于梦想（Dreams）的追求过程，里程碑是已发生的事实。

典型里程碑：
- 📚 **升学类**：小学毕业、初中毕业、高中毕业、大学毕业、获得学位
- 🎓 **成年类**：成年（18岁）、四十不惑、五十知天命、六十耳顺、七十古稀
- 💍 **家庭类**：结婚、成为父母、子女独立、子孙满堂
- 💼 **职业类**：第一份工作、晋升管理岗、退休
- 🏠 **资产类**：买房、买车
- 🌟 **成就类**：梦想完成、跨越重大困难
- ❤️ **关系类**：拥有挚友、拥有导师

### 25.2 里程碑数据结构

```javascript
Milestones = {
  list: [
    {
      id: 'graduated_college',
      name: '大学毕业',
      icon: '🎓',
      category: 'education',      // education | life_stage | family | career | property | dream | special
      description: '拿到了大学文凭',
      yearUnlocked: null,        // null = 未解锁，数字 = 解锁时的年龄
      // 解锁条件（三选一）
      condition: {
        type: 'flag',             // 'flag' | 'attribute' | 'age' | 'custom'
        key: 'graduated',          // flag 名称
        value: true
      }
    },
    {
      id: 'became_adult',
      name: '成年',
      icon: '👤',
      category: 'life_stage',
      description: '正式成为大人',
      yearUnlocked: null,
      condition: { type: 'age', value: 18 }
    },
    {
      id: 'got_married',
      name: '结婚',
      icon: '💍',
      category: 'family',
      description: '与相爱之人携手',
      yearUnlocked: null,
      condition: { type: 'flag', key: 'married', value: true }
    },
    {
      id: 'first_home',
      name: '买房',
      icon: '🏠',
      category: 'property',
      description: '有了属于自己的家',
      yearUnlocked: null,
      condition: { type: 'flag', key: 'own_house', value: true }
    },
    {
      id: 'retired',
      name: '退休',
      icon: '🌅',
      category: 'career',
      description: '功成身退',
      yearUnlocked: null,
      condition: { type: 'flag', key: 'retired', value: true }
    },
    {
      id: 'dream_achieved',
      name: '梦想成真',
      icon: '✨',
      category: 'dream',
      description: '完成了自己追求的梦想',
      yearUnlocked: null,
      condition: { type: 'custom', check: (state) => Object.keys(state.flags).some(f => f.startsWith('dream_') && f.endsWith('_complete')) }
    },
    {
      id: 'healthy_longevity',
      name: '健康长寿',
      icon: '🧘',
      category: 'special',
      description: '年过七十依然身体健康',
      yearUnlocked: null,
      condition: { type: 'compound', checks: [
        { type: 'age', op: '>=', value: 70 },
        { type: 'attribute', key: 'health', op: '>=', value: 60 }
      ]}
    }
    // ... 更多里程碑
  ]
}
```

### 25.3 UI 设计

**位置**：游戏画面顶部，顶栏（TopBar）下方，永久显示

**布局**：
```
┌─────────────────────────────────────────────────────────────┐
│  🎂 25岁  青年  │  ⚡ 精力: ████████ 5/6  │  📅 第25/80年   │
├─────────────────────────────────────────────────────────────┤
│  🏆 人生成就                                                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│  │🎓毕业│ │💍结婚│ │🏠买房│ │ 👤成年│ │🔒初中│ │🔒高中│  …  │
│  │ 22岁 │ │ 26岁 │ │ 32岁 │ │ 18岁 │ │  ──  │ │  ──  │    │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
├─────────────────────────────────────────────────────────────┤
│  常驻区: 身份卡 + 羁绊卡                                     │
│  持有区: 资源卡 + 梦想卡                                     │
│  ...                                                         │
└─────────────────────────────────────────────────────────────┘
```

**已解锁里程碑**：
- 图标 + 名称 + 解锁年份
- 带金色边框和微微发光效果
- 悬停显示描述tooltip

**未解锁里程碑**：
- 灰色半透明，显示为锁或问号 `🔒` + 名称
- 悬停显示解锁条件提示

**新解锁动画**：
- 解锁瞬间 badge 弹出金色粒子 ✨
- 短暂放大后回归正常大小
- 通知提示："🏆 获得成就：大学毕业！"

**滚动**：如果里程碑超过一屏，横向可滚动

### 25.4 实现方案

**新增文件**：`js/milestones.js`

**MilestoneBadge 组件**（CSS）：
```css
.milestone-strip {
  display: flex;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(255,255,255,0.6);
  border-bottom: 1px solid rgba(0,0,0,0.06);
  overflow-x: auto;
  scrollbar-width: thin;
}

.milestone-badge {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;
  padding: 6px 8px;
  border-radius: 10px;
  font-size: 0.7rem;
  transition: all 0.3s ease;
  cursor: default;
}

.milestone-badge.locked {
  background: rgba(0,0,0,0.05);
  opacity: 0.5;
}

.milestone-badge.unlocked {
  background: rgba(255, 215, 0, 0.15);
  border: 1.5px solid rgba(255, 215, 0, 0.6);
  box-shadow: 0 0 8px rgba(255, 215, 0, 0.2);
}

.milestone-badge.unlocked:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 12px rgba(255, 215, 0, 0.4);
}

.milestone-badge.newly-unlocked {
  animation: milestoneUnlock 0.6s ease;
}

@keyframes milestoneUnlock {
  0% { transform: scale(1.3); box-shadow: 0 0 20px rgba(255, 215, 0, 0.8); }
  100% { transform: scale(1); box-shadow: 0 0 8px rgba(255, 215, 0, 0.2); }
}

.milestone-icon { font-size: 1.4rem; }
.milestone-name { font-weight: 600; margin-top: 2px; }
.milestone-year { font-size: 0.6rem; color: #888; }
```

**里程碑自动检查时机**：
- 每次 `Game.endTurn()` 结束时，遍历所有未解锁里程碑，执行条件检查
- 满足条件 → 解锁，记录 `yearUnlocked = GameState.age`，触发动画 + 通知

**索引**：
- `Milestones.get(id)` → 获取单个里程碑
- `Milestones.checkAll(state)` → 检查所有里程碑，返回新解锁列表
- `Milestones.getUnlocked()` → 获取已解锁里程碑
- `Milestones.getByCategory(cat)` → 按分类获取

### 25.5 全里程碑清单

| ID | 名称 | 图标 | 分类 | 解锁条件 |
|----|------|------|------|---------|
| `elementary_school` | 小学毕业 | 🎒 | education | flag: `graduated_elementary` |
| `middle_school` | 初中毕业 | 📕 | education | flag: `graduated_middle` |
| `high_school` | 高中毕业 | 📗 | education | flag: `graduated_high` |
| `college` | 大学毕业于否 | 🎓 | education | flag: `graduated_college` |
| `adult` | 成年 | 👤 | life_stage | age >= 18 |
| `forty` | 四十不惑 | 🧠 | life_stage | age >= 40 |
| `fifty` | 五十知天命 | 🍂 | life_stage | age >= 50 |
| `sixty` | 六十耳顺 | 🎋 | life_stage | age >= 60 |
| `seventy` | 七十古稀 | 🏵️ | life_stage | age >= 70 |
| `first_love` | 初尝爱恋 | 🌸 | family | flag: `had_first_love` |
| `got_married` | 结婚 | 💍 | family | flag: `married` |
| `became_parent` | 成为父母 | 👶 | family | flag: `has_child` |
| `child_grown` | 子女独立 | 🧑 | family | flag: `child_independent` |
| `grandchildren` | 子孙满堂 | 👨‍👩‍👧 | family | bond: `grandchild` exists |
| `first_job` | 第一份工作 | 💼 | career | flag: `had_first_job` |
| `promoted` | 晋升管理岗 | 📈 | career | flag: `promoted` |
| `retired` | 退休 | 🌅 | career | flag: `retired` |
| `first_home` | 买房 | 🏠 | property | flag: `own_house` |
| `car_owner` | 买车 | 🚗 | property | flag: `own_car` |
| `dream_achieved` | 梦想成真 | ✨ | dream | 任意 `dream_*_complete` flag |
| `published_work` | 发表作品 | 📚 | dream | flag: `published` |
| `wealth_achieved` | 财务飞跃 | 💰 | special | wealth >= 70 |
| `healthy_longevity` | 健康长寿 | 🧘 | special | age >= 70 && health >= 60 |
| `crossed_hardship` | 跨越苦难 | 🔥 | special | flag: `crossed_major_hardship` |
| `mentor_figure` | 遇到导师 | 🌳 | special | bond: `mentor` exists |
| `best_friend` | 结识挚友 | 🤝 | special | bond: `bestfriend` intimacy >= 80 |

---

## 二十六、扩展指南

### 新增事件
1. 从 `eventTemplates.js` 复制对应模板
2. 填写 TODO 字段
3. 粘贴到 `events.js` 的 `events[]` 数组中
4. 如果是链条事件，在 `chains.js` 添加触发规则

### 新增梦想
1. 在事件选项中使用 `addDream: { id, name, icon, difficulty }`
2. 在 `Dreams.getCompletionEffects()` 中添加完成奖励
3. 可选：在 `Dreams.getBonus()` 中添加资源加成

### 新增羁绊类型
1. 在 `Bonds.inferType()` 中添加 ID → 类型映射
2. 在 `Bonds.applyPassiveEffects()` 中添加被动效果
3. 可选：在 `Bonds.generateBondEvents()` 中添加互动事件

### 新增状态
1. 在事件选项中使用 `addStatus: { id, name, icon, desc, duration }`
2. 如果影响精力，在 `GameState.calculateEnergy()` 中添加检查

### 新增属性
需要修改多处:
1. `GameState.attributes` 添加属性
2. `Attributes.defs` 添加定义
3. 雷达图轴数调整
4. `Utils.formatEffects` 添加中文名

### 存档系统（预留接口）
```javascript
const saveData = {
  gameState: { age, turn, attributes, hidden, flags, diary, ... },
  chains: EventChains.getSaveData()
};
// localStorage.setItem('save', JSON.stringify(saveData));
// EventChains.loadSaveData(saveData.chains);
```
