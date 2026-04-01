// ==========================================
// Event Card Database
// ==========================================

const EventDB = {
  events: [
    // ============ CHILDHOOD (0-6) ============
    {
      id: 'first_friend',
      name: '交到朋友',
      icon: '👦',
      description: '幼儿园里，有个小朋友主动把玩具分享给你。',
      ageRange: [3, 6],
      energyCost: 1,
      probability: 0.8,
      requirements: {},
      choices: [
        { text: '开心地一起玩', effects: { social: 5, happiness: 5 }, newCards: [] },
        { text: '害羞地躲开', effects: { creativity: 3 }, newCards: [] }
      ],
      forceEvent: false
    },
    {
      id: 'parents_read',
      name: '睡前故事',
      icon: '📖',
      description: '爸爸妈妈在睡前给你讲了一个有趣的故事。',
      ageRange: [2, 6],
      energyCost: 1,
      probability: 0.7,
      requirements: {},
      choices: [
        { text: '听得入了迷，追问后来呢', effects: { knowledge: 5, creativity: 3 }, newCards: [] },
        { text: '听着听着就睡着了', effects: { health: 3, happiness: 2 }, newCards: [] }
      ]
    },
    {
      id: 'curiosity_bug',
      name: '发现一只虫子',
      icon: '🐛',
      description: '花园里，你发现了一只从没见过的虫子。',
      ageRange: [3, 6],
      energyCost: 1,
      probability: 0.6,
      choices: [
        { text: '好奇地观察它', effects: { knowledge: 5, creativity: 3 }, newCards: [] },
        { text: '害怕地跑开', effects: { health: 2 }, newCards: [] },
        { text: '小心翼翼地捏起来', effects: { creativity: 5 }, riskChance: 0.3, risk: { health: -3, desc: '被虫子蜇了一下！' }, newCards: [] }
      ]
    },
    {
      id: 'first_school',
      name: '第一天上学',
      icon: '🏫',
      description: '妈妈牵着你的手，把你送到了幼儿园门口。你回头看着她远去的身影...',
      ageRange: [3, 4],
      energyCost: 1,
      probability: 0.9,
      forceEvent: true,
      choices: [
        { text: '大哭着不想进去', effects: { social: -3, happiness: -5 }, newCards: [] },
        { text: '勇敢地挥手告别', effects: { social: 5, happiness: 3 }, newCards: [] },
        { text: '紧紧抱着妈妈', effects: { happiness: 2 }, newCards: [] }
      ]
    },
    {
      id: 'childhood_dream_astronaut',
      name: '看到星星',
      icon: '⭐',
      description: '夜晚，你第一次注意到满天繁星，觉得它们好美好远...',
      ageRange: [4, 6],
      energyCost: 1,
      probability: 0.4,
      choices: [
        { text: '"我长大要去太空！"', effects: { creativity: 5, happiness: 5 }, newCards: [], addDream: { id: 'astronaut', name: '想当宇航员', icon: '🚀', difficulty: 95 } },
        { text: '静静地看着出神', effects: { creativity: 3, knowledge: 3 }, newCards: [] }
      ]
    },
    {
      id: 'childhood_praise',
      name: '被老师表扬',
      icon: '⭐',
      description: '你画了一幅画，老师在全班面前夸奖了你。',
      ageRange: [4, 6],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '开心地笑', effects: { happiness: 8, creativity: 5 }, newCards: [] },
        { text: '害羞地低下头', effects: { creativity: 3 }, newCards: [] }
      ]
    },
    {
      id: 'childhood_pet',
      name: '想养小动物',
      icon: '🐕',
      description: '邻居家的小狗好可爱，你也想养一只！',
      ageRange: [4, 6],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '央求爸妈买一只', effects: { happiness: 8, social: 3 }, riskChance: 0.5, risk: { happiness: -5, desc: '爸妈说家里不方便养...' }, addDream: { id: 'pet', name: '养一只狗', icon: '🐕', difficulty: 30 } },
        { text: '偷偷喂邻居家的', effects: { happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'childhood_sick',
      name: '发烧了',
      icon: '🤒',
      description: '你发了高烧，妈妈整夜守在你身边。',
      ageRange: [1, 6],
      energyCost: 0,
      probability: 0.4,
      forceEvent: true,
      choices: [
        { text: '乖乖吃药', effects: { health: -5, happiness: -3 }, newCards: [] },
        { text: '在妈妈怀里哭', effects: { health: -3, social: 3 }, newCards: [] }
      ]
    },

    // ============ YOUTH (7-17) ============
    {
      id: 'exam_pressure',
      name: '期中考试',
      icon: '📝',
      description: '考试快到了，你需要决定怎么准备。',
      ageRange: [7, 17],
      energyCost: 2,
      probability: 0.8,
      choices: [
        { text: '拼命复习', effects: { knowledge: 8, health: -3, happiness: -2 }, newCards: [] },
        { text: '正常准备', effects: { knowledge: 4 }, newCards: [] },
        { text: '随缘吧', effects: { happiness: 3, knowledge: -2 }, newCards: [] }
      ]
    },
    {
      id: 'best_friend',
      name: '知心好友',
      icon: '🤝',
      description: '班上有个人和你特别合得来，你们越来越亲近。',
      ageRange: [8, 15],
      energyCost: 1,
      probability: 0.7,
      requirements: { social: 15 },
      choices: [
        { text: '主动交朋友', effects: { social: 8, happiness: 5 }, addBond: { id: 'bestfriend', name: '好友小明', icon: '👫', intimacy: 60 } },
        { text: '保持距离', effects: { knowledge: 3 }, newCards: [] }
      ]
    },
    {
      id: 'talent_discovery',
      name: '发现天赋',
      icon: '🌟',
      description: '老师说你在某方面有特别的天赋...',
      ageRange: [8, 14],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '是绘画天赋！开始学画', effects: { creativity: 10 }, addDream: { id: 'painter', name: '成为画家', icon: '🎨', difficulty: 60 } },
        { text: '是音乐天赋！开始学琴', effects: { creativity: 8, happiness: 5 }, addDream: { id: 'musician', name: '学一门乐器', icon: '🎵', difficulty: 50 } },
        { text: '是学习天赋！更加努力', effects: { knowledge: 10 }, newCards: [] }
      ]
    },
    {
      id: 'school_bully',
      name: '校园欺凌',
      icon: '😰',
      description: '有几个同学开始欺负你，嘲笑你的样子。',
      ageRange: [8, 15],
      energyCost: 0,
      probability: 0.3,
      forceEvent: true,
      choices: [
        { text: '告诉老师和家长', effects: { social: 3, happiness: -5 }, newCards: [] },
        { text: '忍气吞声', effects: { happiness: -10, health: -3 }, addStatus: { id: 'anxiety', name: '焦虑', icon: '😰', desc: '心里总是不安', duration: 3 } },
        { text: '勇敢反抗', effects: { social: 5, happiness: -3 }, riskChance: 0.4, risk: { health: -5, desc: '被打了一顿...' }, newCards: [] }
      ]
    },
    {
      id: 'summer_adventure',
      name: '暑假冒险',
      icon: '🌴',
      description: '漫长的暑假，你可以做些特别的事。',
      ageRange: [10, 16],
      energyCost: 2,
      probability: 0.6,
      choices: [
        { text: '和朋友去河边探险', effects: { social: 5, health: 3, happiness: 8 }, riskChance: 0.15, risk: { health: -10, desc: '摔伤了！' }, newCards: [] },
        { text: '参加夏令营', effects: { social: 8, knowledge: 3 }, newCards: [] },
        { text: '宅在家里看书/打游戏', effects: { knowledge: 5, creativity: 3 }, newCards: [] }
      ]
    },
    {
      id: 'first_love',
      name: '心动的感觉',
      icon: '💗',
      description: '你在教室里注意到一个人，心跳开始加速...',
      ageRange: [14, 18],
      energyCost: 2,
      probability: 0.6,
      requirements: { social: 20 },
      choices: [
        { text: '鼓起勇气表白', effects: { happiness: 10, social: 5 }, riskChance: 0.4, risk: { happiness: -15, desc: '被拒绝了...' }, addBond: { id: 'first_love', name: '初恋', icon: '💕', intimacy: 70 } },
        { text: '默默放在心里', effects: { creativity: 5 }, addStatus: { id: 'secret_crush', name: '暗恋', icon: '💭', desc: '心里有个秘密', duration: 3 } },
        { text: '专注学业', effects: { knowledge: 5 }, newCards: [] }
      ]
    },
    {
      id: 'rebel_parents',
      name: '和父母争吵',
      icon: '😤',
      description: '你觉得爸妈什么都不理解你，大吵了一架。',
      ageRange: [13, 17],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '摔门把自己关在房间', effects: { happiness: -8 }, modifyBond: { id: 'father', intimacy: -15 }, newCards: [] },
        { text: '冷静下来道歉', effects: { social: 5, happiness: -3 }, modifyBond: { id: 'mother', intimacy: 5 }, newCards: [] },
        { text: '写日记发泄', effects: { creativity: 5, happiness: -3 }, newCards: [] }
      ]
    },
    {
      id: 'competition',
      name: '参加竞赛',
      icon: '🏆',
      description: '学校推荐你参加一个学科竞赛。',
      ageRange: [12, 17],
      energyCost: 2,
      probability: 0.4,
      requirements: { knowledge: 30 },
      choices: [
        { text: '全力以赴准备', effects: { knowledge: 12 }, riskChance: 0.3, risk: { happiness: -5, desc: '没有获奖，很失落' }, newCards: [], successNewCards: ['resource_award'] },
        { text: '参加但不太拼', effects: { knowledge: 5 }, newCards: [] },
        { text: '放弃，不想太累', effects: { health: 3, happiness: 2 }, newCards: [] }
      ]
    },
    {
      id: 'idol',
      name: '追星',
      icon: '🌟',
      description: '你疯狂迷上了一个歌手/明星。',
      ageRange: [12, 17],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '投入大量时间追星', effects: { happiness: 10, knowledge: -3 }, newCards: [] },
        { text: '理性追星，也不耽误学习', effects: { happiness: 5 }, newCards: [] },
        { text: '受其启发，开始创作', effects: { creativity: 8, happiness: 5 }, newCards: [] }
      ]
    },
    {
      id: 'arts_vs_science',
      name: '文理分科',
      icon: '📐',
      description: '高中分科的日子到了，这是一个重要的选择。',
      ageRange: [15, 16],
      energyCost: 2,
      probability: 0.95,
      forceEvent: true,
      choices: [
        { text: '选择理科', effects: { knowledge: 8 }, newCards: [], setFlag: 'science_track' },
        { text: '选择文科', effects: { creativity: 5, social: 5 }, newCards: [], setFlag: 'arts_track' },
        { text: '选择艺术方向', effects: { creativity: 12 }, newCards: [], setFlag: 'art_track' }
      ]
    },

    // ============ YOUNG ADULT (18-30) ============
    {
      id: 'gaokao',
      name: '高考',
      icon: '📝',
      description: '人生第一个真正的大关——高考。十年寒窗，在此一举。',
      ageRange: [18, 18],
      energyCost: 3,
      probability: 1.0,
      forceEvent: true,
      // 只在没有文理分科flag时显示通用高考 (有分科flag的走链条专属高考)
      excludeFlags: ['science_track', 'arts_track', 'art_track'],
      choices: [
        { text: '超常发挥！', effects: { knowledge: 10, happiness: 15 }, requirements: { knowledge: 40 }, setFlag: 'good_university', addResource: { id: 'diploma_good', name: '重点大学', icon: '🎓', value: '985' } },
        { text: '正常发挥', effects: { knowledge: 5, happiness: 5 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '本科' } },
        { text: '放弃高考，直接工作', effects: { wealth: 5 }, newCards: [], setFlag: 'no_college' }
      ]
    },
    {
      id: 'college_life',
      name: '大学生活',
      icon: '🎓',
      description: '大学是一个全新的世界，充满了可能性。',
      ageRange: [19, 22],
      energyCost: 2,
      probability: 0.8,
      choices: [
        { text: '泡图书馆，努力学习', effects: { knowledge: 10, social: -3 }, newCards: [] },
        { text: '参加社团，广交朋友', effects: { social: 10, happiness: 5 }, newCards: [] },
        { text: '谈恋爱', effects: { happiness: 8, social: 5 }, riskChance: 0.3, risk: { happiness: -10, desc: '感情没有走到最后...' }, addBond: { id: 'college_lover', name: '恋人', icon: '💑', intimacy: 65 } },
        { text: '创业/做副业', effects: { wealth: 8, creativity: 5 }, riskChance: 0.5, risk: { wealth: -5, desc: '赔了不少钱...' }, newCards: [] }
      ]
    },
    {
      id: 'first_job',
      name: '初入职场',
      icon: '💼',
      description: '毕业了，是时候面对真实的社会。面试、加班、职场关系...',
      ageRange: [22, 25],
      energyCost: 2,
      probability: 0.9,
      choices: [
        { text: '进大公司，安稳发展', effects: { wealth: 8, knowledge: 3 }, setFlag: 'corporate', newCards: [] },
        { text: '进小公司，快速成长', effects: { knowledge: 8, creativity: 5 }, riskChance: 0.3, risk: { wealth: -5, desc: '公司经营不善...' }, newCards: [] },
        { text: '考公务员', effects: { wealth: 5 }, riskChance: 0.5, risk: { happiness: -5, desc: '没考上...' }, setFlag: 'civil_servant', newCards: [] },
        { text: '继续深造（考研/出国）', effects: { knowledge: 12 }, setFlag: 'graduate_study', addResource: { id: 'diploma_master', name: '硕士学历', icon: '🎓', value: '硕士' } }
      ]
    },
    {
      id: 'rental_life',
      name: '租房生活',
      icon: '🏠',
      description: '在大城市租了个小房间，虽然小，但这是你自己的空间。',
      ageRange: [22, 28],
      energyCost: 1,
      probability: 0.7,
      choices: [
        { text: '精心布置小窝', effects: { happiness: 5, creativity: 3, wealth: -3 }, newCards: [] },
        { text: '将就着住，省钱要紧', effects: { wealth: 5, happiness: -3 }, newCards: [] }
      ]
    },
    {
      id: 'love_relationship',
      name: '遇到对的人',
      icon: '💕',
      description: '在某个普通的日子，你遇到了一个让你心动的人。',
      ageRange: [23, 32],
      energyCost: 2,
      probability: 0.5,
      requirements: { social: 25 },
      choices: [
        { text: '勇敢追求', effects: { happiness: 12, social: 5 }, riskChance: 0.25, risk: { happiness: -8, desc: '对方有喜欢的人了...' }, addBond: { id: 'lover', name: '爱人', icon: '❤️', intimacy: 75 } },
        { text: '先做朋友', effects: { social: 5, happiness: 3 }, newCards: [] },
        { text: '算了，现在不想谈感情', effects: { knowledge: 3 }, newCards: [] }
      ]
    },
    {
      id: 'startup_idea',
      name: '创业念头',
      icon: '💡',
      description: '你有了一个创业的好主意，但这意味着放弃稳定的工作...',
      ageRange: [24, 35],
      energyCost: 3,
      probability: 0.4,
      requirements: { creativity: 25 },
      choices: [
        { text: '辞职创业！', effects: { creativity: 10 }, riskChance: 0.5, risk: { wealth: -20, happiness: -10, desc: '创业失败了，赔了很多钱...' }, riskSetFlag: 'startup_fail', addDream: { id: 'entrepreneur', name: '创业成功', icon: '🚀', difficulty: 70 }, successEffects: { wealth: 20, fame: 10 }, successSetFlag: 'startup_success' },
        { text: '先兼职做做看', effects: { creativity: 5, wealth: 3 }, newCards: [] },
        { text: '太冒险了，算了', effects: { happiness: -3 }, addStatus: { id: 'regret_startup', name: '一丝遗憾', icon: '😔', desc: '如果当初...', duration: 5 } }
      ]
    },
    {
      id: 'abroad_opportunity',
      name: '出国机会',
      icon: '✈️',
      description: '你获得了一个出国深造/工作的机会。',
      ageRange: [22, 30],
      energyCost: 3,
      probability: 0.3,
      requirements: { knowledge: 35 },
      choices: [
        { text: '抓住机会出国！', effects: { knowledge: 15, social: -10, happiness: 5 }, addDream: { id: 'travel_world', name: '环游世界', icon: '✈️', difficulty: 50 }, newCards: [] },
        { text: '留在家人身边', effects: { social: 5, happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'career_choice',
      name: '职业转折',
      icon: '🔀',
      description: '你对现在的工作感到迷茫，也许该换个方向？',
      ageRange: [25, 35],
      energyCost: 2,
      probability: 0.5,
      choices: [
        { text: '跳槽到新领域', effects: { knowledge: 8, creativity: 5, wealth: -5 }, newCards: [] },
        { text: '深耕现有领域', effects: { knowledge: 5, wealth: 5 }, newCards: [] },
        { text: '辞职gap year', effects: { happiness: 10, wealth: -10, creativity: 8 }, newCards: [] }
      ]
    },
    {
      id: 'invest_start',
      name: '开始理财',
      icon: '📈',
      description: '朋友推荐你开始投资理财。',
      ageRange: [24, 35],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '学习投资知识', effects: { knowledge: 5, wealth: 5 }, newCards: [] },
        { text: '跟风投资', effects: {}, riskChance: 0.5, risk: { wealth: -10, desc: '亏了不少...' }, successEffects: { wealth: 10 }, newCards: [] },
        { text: '太复杂了，还是存银行', effects: { wealth: 2 }, newCards: [] }
      ]
    },

    // ============ MIDDLE AGE (31-50) ============
    {
      id: 'marriage',
      name: '步入婚姻',
      icon: '💒',
      description: '你和爱人决定走进婚姻殿堂。',
      ageRange: [26, 38],
      energyCost: 3,
      probability: 0.6,
      requirements: { social: 30 },
      choices: [
        { text: '办一场浪漫的婚礼', effects: { happiness: 15, wealth: -15, social: 10 }, setFlag: 'married', newCards: [] },
        { text: '简单领证，不铺张', effects: { happiness: 10, social: 3 }, setFlag: 'married', newCards: [] },
        { text: '还没准备好...', effects: { happiness: -5 }, newCards: [] }
      ]
    },
    {
      id: 'buy_house',
      name: '买房',
      icon: '🏠',
      description: '攒了好久的钱，终于可以考虑买房了。',
      ageRange: [28, 45],
      energyCost: 3,
      probability: 0.6,
      requirements: { wealth: 30 },
      choices: [
        { text: '贷款买房', effects: { happiness: 8, wealth: -20 }, setFlag: 'own_house', addResource: { id: 'house', name: '房子', icon: '🏠', value: '按揭中' } },
        { text: '继续租房，留着钱投资', effects: { wealth: 5 }, newCards: [] },
        { text: '回老家买', effects: { wealth: -10, happiness: 5 }, setFlag: 'own_house', newCards: [] }
      ]
    },
    {
      id: 'have_child',
      name: '迎接新生命',
      icon: '👶',
      description: '你的孩子出生了！看着那张小脸，你感到前所未有的幸福和责任。',
      ageRange: [27, 40],
      energyCost: 3,
      probability: 0.5,
      choices: [
        { text: '全心投入育儿', effects: { happiness: 15, social: 5 }, setFlag: 'has_child', addBond: { id: 'child', name: '孩子', icon: '👶', intimacy: 90 } },
        { text: '尽量平衡工作和家庭', effects: { happiness: 10 }, setFlag: 'has_child', addBond: { id: 'child', name: '孩子', icon: '👶', intimacy: 75 } }
      ]
    },
    {
      id: 'promotion',
      name: '升职机会',
      icon: '📈',
      description: '领导提出要提拔你，但这意味着更多的加班和出差。',
      ageRange: [30, 48],
      energyCost: 2,
      probability: 0.5,
      requirements: { knowledge: 35 },
      choices: [
        { text: '接受升职', effects: { wealth: 15, fame: 5, health: -5, happiness: -3 }, newCards: [] },
        { text: '婉拒，现在的节奏很好', effects: { happiness: 5, health: 3 }, newCards: [] }
      ]
    },
    {
      id: 'midlife_crisis',
      name: '中年危机',
      icon: '😟',
      description: '某天清晨醒来，你突然开始质疑这一切是否有意义...',
      ageRange: [38, 48],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '重新审视人生，做出改变', effects: { creativity: 8, happiness: -5 }, newCards: [] },
        { text: '和家人/朋友倾诉', effects: { social: 5, happiness: 3 }, newCards: [] },
        { text: '压在心里继续前行', effects: { happiness: -10 }, addStatus: { id: 'anxiety', name: '焦虑', icon: '😰', desc: '对未来感到迷茫', duration: 3 } },
        { text: '开始一个新爱好', effects: { creativity: 10, happiness: 8 }, newCards: [] }
      ]
    },
    {
      id: 'parents_aging',
      name: '父母老了',
      icon: '👴',
      description: '回家看望父母时，你突然发现他们的头发全白了...',
      ageRange: [35, 50],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      choices: [
        { text: '多花时间陪伴', effects: { happiness: 5, social: 5 }, modifyBond: { id: 'mother', intimacy: 10 }, newCards: [] },
        { text: '给他们更好的生活条件', effects: { wealth: -10, happiness: 3 }, newCards: [] },
        { text: '内疚，但实在太忙了', effects: { happiness: -8 }, modifyBond: { id: 'father', intimacy: -10 }, newCards: [] }
      ]
    },
    {
      id: 'marriage_test',
      name: '婚姻考验',
      icon: '💔',
      description: '和爱人因为一些事产生了很大的分歧...',
      ageRange: [32, 48],
      energyCost: 2,
      probability: 0.4,
      choices: [
        { text: '坦诚沟通，一起解决', effects: { social: 5, happiness: 5 }, modifyBond: { id: 'lover', intimacy: 10 }, newCards: [] },
        { text: '暂时冷处理', effects: { happiness: -5 }, modifyBond: { id: 'lover', intimacy: -10 }, newCards: [] },
        { text: '考虑离婚', effects: { happiness: -15, wealth: -10, social: -5 }, setFlag: 'divorced', removeBond: 'lover', addStatus: { id: 'heartbroken', name: '心碎', icon: '💔', desc: '心里空了一块', duration: 5 } }
      ]
    },
    {
      id: 'layoff',
      name: '裁员风波',
      icon: '📉',
      description: '公司大规模裁员，你的名字赫然在列...',
      ageRange: [30, 50],
      energyCost: 0,
      probability: 0.3,
      forceEvent: true,
      choices: [
        { text: '振作起来找新工作', effects: { happiness: -8, wealth: -5 }, newCards: [] },
        { text: '借此机会创业', effects: { creativity: 10, wealth: -10 }, riskChance: 0.4, risk: { wealth: -15, desc: '创业也不顺利...' }, successEffects: { wealth: 15, fame: 5 }, newCards: [] },
        { text: '休息一段时间', effects: { health: 5, happiness: -5, wealth: -8 }, newCards: [] }
      ]
    },
    {
      id: 'child_grows',
      name: '孩子的成长',
      icon: '🎒',
      description: '孩子慢慢长大了，有了自己的想法和世界。',
      ageRange: [35, 50],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '尊重孩子的选择', effects: { social: 5, happiness: 5 }, modifyBond: { id: 'child', intimacy: 10 }, newCards: [] },
        { text: '严格管教', effects: { knowledge: 3 }, modifyBond: { id: 'child', intimacy: -10 }, newCards: [] },
        { text: '和孩子做朋友', effects: { happiness: 8, social: 5 }, modifyBond: { id: 'child', intimacy: 15 }, newCards: [] }
      ]
    },
    {
      id: 'write_book',
      name: '想写一本书',
      icon: '📝',
      description: '你一直觉得自己有个故事想讲给世界听...',
      ageRange: [30, 60],
      energyCost: 2,
      probability: 0.3,
      requirements: { creativity: 30 },
      choices: [
        { text: '开始写吧！', effects: { creativity: 8 }, addDream: { id: 'write_book', name: '写一本书', icon: '📖', difficulty: 55 } },
        { text: '等退休后再说', effects: { happiness: -2 }, newCards: [] }
      ]
    },

    // ============ MATURE (51-65) ============
    {
      id: 'health_check',
      name: '体检报告',
      icon: '🏥',
      description: '今年的体检报告上多了几个异常指标...',
      ageRange: [50, 70],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      choices: [
        { text: '认真调养身体', effects: { health: 5, wealth: -5 }, newCards: [] },
        { text: '不以为意', effects: { health: -10 }, riskChance: 0.3, risk: { health: -20, desc: '小问题拖成了大问题...' }, addStatus: { id: 'serious_illness', name: '重疾', icon: '🏥', desc: '身体出了大问题', duration: 5 } },
        { text: '开始锻炼和健康饮食', effects: { health: 10, happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'child_leaves',
      name: '孩子独立了',
      icon: '🕊️',
      description: '孩子要去远方上大学/工作了。你看着空荡荡的房间...',
      ageRange: [50, 58],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      choices: [
        { text: '祝福孩子，重新安排自己的生活', effects: { happiness: 5, creativity: 5 }, newCards: [] },
        { text: '不舍，经常打电话', effects: { social: 3, happiness: -3 }, modifyBond: { id: 'child', intimacy: 5 }, newCards: [] },
        { text: '终于有自己的时间了', effects: { happiness: 8, creativity: 8 }, newCards: [] }
      ]
    },
    {
      id: 'retirement_plan',
      name: '退休规划',
      icon: '🌅',
      description: '退休的日子越来越近了，你开始思考退休后的生活...',
      ageRange: [55, 62],
      energyCost: 2,
      probability: 0.7,
      choices: [
        { text: '提前退休，享受生活', effects: { happiness: 10, wealth: -5 }, setFlag: 'early_retire', newCards: [] },
        { text: '规划退休金和养老', effects: { wealth: 5 }, newCards: [] },
        { text: '继续工作，闲不住', effects: { wealth: 8, health: -3 }, newCards: [] }
      ]
    },
    {
      id: 'old_dream_revisit',
      name: '重拾旧梦',
      icon: '🌟',
      description: '整理旧物时，你发现了年轻时画的画/写的文字/收藏的物品...',
      ageRange: [50, 65],
      energyCost: 1,
      probability: 0.5,
      choices: [
        { text: '重新拾起这个爱好', effects: { happiness: 10, creativity: 8 }, newCards: [] },
        { text: '感慨一番，放回原处', effects: { happiness: -3 }, addStatus: { id: 'nostalgia', name: '怀旧', icon: '🍂', desc: '往事涌上心头', duration: 2 } },
        { text: '把它传给后辈', effects: { social: 5, happiness: 5 }, newCards: [] }
      ]
    },
    {
      id: 'parent_pass',
      name: '亲人离世',
      icon: '🕯️',
      description: '你接到了一个电话，心沉到了谷底...',
      ageRange: [45, 65],
      energyCost: 0,
      probability: 0.4,
      forceEvent: true,
      choices: [
        { text: '陪伴最后一程', effects: { happiness: -15, social: 5 }, removeBond: 'father', newCards: [] },
        { text: '坚强面对', effects: { happiness: -10 }, removeBond: 'mother', newCards: [] }
      ]
    },
    {
      id: 'travel_dream',
      name: '一场旅行',
      icon: '🗺️',
      description: '你想去一个一直想去但从没去过的地方。',
      ageRange: [50, 70],
      energyCost: 2,
      probability: 0.5,
      requirements: { wealth: 20 },
      choices: [
        { text: '说走就走！', effects: { happiness: 15, wealth: -10, creativity: 5 }, newCards: [] },
        { text: '等有更多时间再说', effects: { happiness: -3 }, newCards: [] }
      ]
    },

    // ============ ELDERLY (66-80) ============
    {
      id: 'retirement_life',
      name: '退休生活',
      icon: '🌅',
      description: '退休了，每天的时间都是自己的。',
      ageRange: [65, 70],
      energyCost: 1,
      probability: 0.8,
      choices: [
        { text: '学习新东西', effects: { knowledge: 5, happiness: 8, creativity: 5 }, newCards: [] },
        { text: '锻炼身体，跳广场舞', effects: { health: 8, social: 5, happiness: 5 }, newCards: [] },
        { text: '含饴弄孙', effects: { happiness: 10, social: 5 }, newCards: [] },
        { text: '旅游看世界', effects: { happiness: 8, creativity: 5, wealth: -5 }, newCards: [] }
      ]
    },
    {
      id: 'old_friend_reunion',
      name: '老友重逢',
      icon: '🤝',
      description: '多年不见的老朋友联系上了你...',
      ageRange: [60, 78],
      energyCost: 1,
      probability: 0.4,
      choices: [
        { text: '约出来叙旧', effects: { happiness: 12, social: 8 }, newCards: [] },
        { text: '在电话里聊聊就好', effects: { happiness: 5, social: 3 }, newCards: [] }
      ]
    },
    {
      id: 'body_decline',
      name: '身体退化',
      icon: '🩺',
      description: '你发现自己的身体不如从前了，有些事力不从心。',
      ageRange: [65, 80],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      choices: [
        { text: '坦然接受，量力而行', effects: { health: -5, happiness: 3 }, newCards: [] },
        { text: '积极锻炼对抗', effects: { health: -2, happiness: 5 }, newCards: [] },
        { text: '有点沮丧', effects: { health: -8, happiness: -8 }, newCards: [] }
      ]
    },
    {
      id: 'life_wisdom',
      name: '人生感悟',
      icon: '🌳',
      description: '坐在公园的长椅上，你回想起这一路走来的点点滴滴...',
      ageRange: [68, 80],
      energyCost: 1,
      probability: 0.6,
      choices: [
        { text: '把人生经验写下来', effects: { creativity: 8, knowledge: 5, happiness: 8 }, addDream: { id: 'memoir', name: '写回忆录', icon: '📖', difficulty: 40 } },
        { text: '讲给后辈听', effects: { social: 8, happiness: 10 }, newCards: [] },
        { text: '静静地微笑', effects: { happiness: 12 }, newCards: [] }
      ]
    },
    {
      id: 'legacy',
      name: '传承',
      icon: '🎁',
      description: '你想为这个世界留下些什么...',
      ageRange: [70, 80],
      energyCost: 2,
      probability: 0.5,
      choices: [
        { text: '资助年轻人', effects: { wealth: -10, social: 10, happiness: 10, fame: 5 }, newCards: [] },
        { text: '整理自己的作品/成果', effects: { creativity: 5, happiness: 8 }, newCards: [] },
        { text: '和家人在一起就好', effects: { happiness: 12, social: 5 }, newCards: [] }
      ]
    },
    {
      id: 'grandchild',
      name: '孙辈出生',
      icon: '👶',
      description: '你当爷爷/奶奶了！看着小小的生命，仿佛看到了新的开始。',
      ageRange: [55, 70],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '开心得合不拢嘴', effects: { happiness: 15, social: 5 }, addBond: { id: 'grandchild', name: '孙子/孙女', icon: '👶', intimacy: 80 } },
        { text: '帮忙带孩子', effects: { happiness: 10, health: -3, social: 5 }, addBond: { id: 'grandchild', name: '孙子/孙女', icon: '👶', intimacy: 85 } }
      ]
    },
    {
      id: 'final_peace',
      name: '内心平静',
      icon: '☮️',
      description: '你感到一种从未有过的平静和满足。',
      ageRange: [72, 80],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '感恩一切', effects: { happiness: 15 }, newCards: [] },
        { text: '还有些遗憾', effects: { happiness: 5, creativity: 5 }, newCards: [] }
      ]
    },

    // ============ CROSS-AGE EVENTS ============
    {
      id: 'unexpected_money',
      name: '意外之财',
      icon: '💰',
      description: '你意外得到了一笔钱。',
      ageRange: [18, 70],
      energyCost: 0,
      probability: 0.15,
      forceEvent: true,
      choices: [
        { text: '存起来', effects: { wealth: 10 }, newCards: [] },
        { text: '犒劳自己', effects: { happiness: 8, wealth: 3 }, newCards: [] },
        { text: '帮助需要的人', effects: { social: 8, happiness: 5, fame: 3 }, newCards: [] }
      ]
    },
    {
      id: 'inspiration_strike',
      name: '灵感迸发',
      icon: '💡',
      description: '某个瞬间，你脑海中闪过一个绝妙的想法！',
      ageRange: [10, 70],
      energyCost: 0,
      probability: 0.2,
      forceEvent: true,
      choices: [
        { text: '立刻记下来并行动', effects: { creativity: 10, happiness: 5 }, addStatus: { id: 'inspiration', name: '灵感迸发', icon: '💡', desc: '思如泉涌！', duration: 1 } },
        { text: '想想就算了', effects: { creativity: 2 }, newCards: [] }
      ]
    },
    {
      id: 'read_book',
      name: '读到好书',
      icon: '📚',
      description: '你读到了一本改变你想法的好书。',
      ageRange: [10, 80],
      energyCost: 1,
      probability: 0.4,
      choices: [
        { text: '反复品读', effects: { knowledge: 8, creativity: 3 }, newCards: [] },
        { text: '推荐给朋友', effects: { knowledge: 5, social: 3 }, newCards: [] },
        { text: '受启发写自己的感悟', effects: { creativity: 8, knowledge: 3 }, newCards: [] }
      ]
    },
    {
      id: 'volunteer',
      name: '志愿服务',
      icon: '🤲',
      description: '有机会参加志愿服务活动。',
      ageRange: [15, 75],
      energyCost: 1,
      probability: 0.3,
      choices: [
        { text: '参加！', effects: { social: 8, happiness: 5, fame: 2 }, newCards: [] },
        { text: '没有时间', effects: {}, newCards: [] }
      ]
    },
    {
      id: 'natural_disaster',
      name: '自然灾害',
      icon: '🌊',
      description: '一场自然灾害影响了你的生活...',
      ageRange: [5, 80],
      energyCost: 0,
      probability: 0.1,
      forceEvent: true,
      choices: [
        { text: '互帮互助，共渡难关', effects: { wealth: -8, social: 10, happiness: -5 }, newCards: [] },
        { text: '尽力保护家人', effects: { wealth: -5, health: -5, social: 5 }, newCards: [] }
      ]
    },
    {
      id: 'pet_companion',
      name: '养了宠物',
      icon: '🐱',
      description: '你开始养了一只可爱的小动物。',
      ageRange: [20, 70],
      energyCost: 1,
      probability: 0.3,
      choices: [
        { text: '精心照顾', effects: { happiness: 8, social: 3, wealth: -3 }, addBond: { id: 'pet', name: '宠物', icon: '🐱', intimacy: 70 } },
        { text: '算了，没精力', effects: {}, newCards: [] }
      ]
    },
    {
      id: 'learn_skill',
      name: '学习新技能',
      icon: '🎯',
      description: '你有机会学习一项新技能。',
      ageRange: [15, 65],
      energyCost: 2,
      probability: 0.4,
      choices: [
        { text: '认真学习', effects: { knowledge: 8, creativity: 5 }, newCards: [] },
        { text: '浅尝辄止', effects: { knowledge: 3 }, newCards: [] },
        { text: '没兴趣', effects: {}, newCards: [] }
      ]
    },
    {
      id: 'concert',
      name: '一场音乐会',
      icon: '🎵',
      description: '你去听了一场美妙的音乐会。',
      ageRange: [12, 75],
      energyCost: 1,
      probability: 0.3,
      choices: [
        { text: '深受感动', effects: { happiness: 8, creativity: 8 }, addDream: { id: 'musician', name: '学一门乐器', icon: '🎵', difficulty: 50 } },
        { text: '欣赏音乐，放松心情', effects: { happiness: 5, health: 3 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 教育线 (Chain Events - Education) ============
    // =================================================================
    {
      id: 'science_gaokao',
      name: '理科高考',
      icon: '🔬',
      description: '选了理科的你，面对着数理化的终极考验。公式和定理在脑海中飞速旋转...',
      ageRange: [17, 19],
      energyCost: 3,
      probability: 1.0,
      forceEvent: true,
      requireFlags: ['science_track'],
      choices: [
        { text: '超常发挥，数理化全优！', effects: { knowledge: 15, happiness: 15 }, requirements: { knowledge: 45 }, setFlag: 'good_university', addResource: { id: 'diploma_good', name: '重点理工大学', icon: '🎓', value: '985理工' } },
        { text: '稳定发挥', effects: { knowledge: 8, happiness: 5 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '理科本科' } },
        { text: '紧张失误，发挥不好', effects: { knowledge: 3, happiness: -10 }, riskChance: 0.3, risk: { happiness: -15, desc: '高考失利，人生第一次重大挫折...' }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '普通本科' } },
        { text: '放弃高考', effects: { wealth: 3 }, setFlag: 'no_college', newCards: [] }
      ]
    },
    {
      id: 'arts_gaokao',
      name: '文科高考',
      icon: '📜',
      description: '选了文科的你，面对着政史地的终极考验。笔下流淌着积累的文字与思考...',
      ageRange: [17, 19],
      energyCost: 3,
      probability: 1.0,
      forceEvent: true,
      requireFlags: ['arts_track'],
      choices: [
        { text: '文采斐然，一鸣惊人！', effects: { knowledge: 12, creativity: 8, happiness: 15 }, requirements: { knowledge: 40 }, setFlag: 'good_university', addResource: { id: 'diploma_good', name: '名牌文科大学', icon: '🎓', value: '985文科' } },
        { text: '中规中矩', effects: { knowledge: 5, happiness: 5 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '文科本科' } },
        { text: '高考失利', effects: { happiness: -10 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '普通本科' } },
        { text: '放弃高考', effects: { wealth: 3 }, setFlag: 'no_college', newCards: [] }
      ]
    },
    {
      id: 'art_gaokao',
      name: '艺术考试',
      icon: '🎨',
      description: '选择了艺术方向的你，要经历艺考和文化课的双重考验。背着画板/乐器奔波在各个考场之间...',
      ageRange: [17, 19],
      energyCost: 3,
      probability: 1.0,
      forceEvent: true,
      requireFlags: ['art_track'],
      choices: [
        { text: '艺考出色，进入顶尖艺术院校', effects: { creativity: 15, happiness: 15 }, requirements: { creativity: 35 }, setFlag: 'art_school', setFlags: ['good_university', 'art_school'], addResource: { id: 'diploma_art', name: '艺术院校', icon: '🎓', value: '顶尖艺校' } },
        { text: '通过艺考，上了普通艺术学校', effects: { creativity: 8, happiness: 5 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '艺术本科' } },
        { text: '艺考没通过，走普通高考', effects: { happiness: -8, knowledge: 3 }, setFlag: 'normal_university', addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '普通本科' } },
        { text: '不想考了，直接出去闯', effects: { creativity: 5 }, setFlag: 'no_college', newCards: [] }
      ]
    },
    {
      id: 'campus_research',
      name: '实验室机会',
      icon: '🔬',
      description: '教授邀请你加入他的研究团队，这是大多数同学梦寐以求的机会。',
      ageRange: [19, 23],
      energyCost: 2,
      probability: 0.8,
      requireFlags: ['good_university'],
      choices: [
        { text: '全力投入科研', effects: { knowledge: 15, creativity: 5 }, setFlag: 'research_path', addDream: { id: 'academic', name: '学术之路', icon: '🎓', difficulty: 70 } },
        { text: '参与但不沉迷', effects: { knowledge: 8 }, newCards: [] },
        { text: '拒绝，想做别的', effects: { happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'scholarship_chance',
      name: '奖学金评选',
      icon: '🏅',
      description: '凭借优异的成绩，你获得了竞争国家奖学金的机会。',
      ageRange: [19, 23],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['good_university'],
      choices: [
        { text: '全力争取', effects: { knowledge: 5, wealth: 10, fame: 3 }, riskChance: 0.3, risk: { happiness: -5, desc: '差一点点没拿到...' }, addResource: { id: 'scholarship', name: '国家奖学金', icon: '🏅', value: '荣誉' } },
        { text: '顺其自然', effects: { knowledge: 3, happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'campus_life_ordinary',
      name: '平凡的大学日子',
      icon: '🏫',
      description: '大学生活没有想象中那么精彩，但也有自己的乐趣。',
      ageRange: [19, 23],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['normal_university'],
      excludeFlags: ['good_university'],
      choices: [
        { text: '努力考证，为简历加分', effects: { knowledge: 8, happiness: -3 }, addResource: { id: 'certificates', name: '一堆证书', icon: '📜', value: '证书' } },
        { text: '享受大学时光', effects: { happiness: 8, social: 5 }, newCards: [] },
        { text: '找实习积累经验', effects: { knowledge: 5, wealth: 3 }, newCards: [] }
      ]
    },
    {
      id: 'part_time_job',
      name: '兼职生活',
      icon: '🍔',
      description: '为了减轻家里负担，你开始在课余时间打工。',
      ageRange: [19, 23],
      energyCost: 1,
      probability: 0.7,
      requireFlags: ['normal_university'],
      choices: [
        { text: '认真打工赚钱', effects: { wealth: 8, health: -3, experience: 3 }, newCards: [] },
        { text: '做家教，一举两得', effects: { wealth: 5, knowledge: 5 }, newCards: [] },
        { text: '太累了还是专心学习', effects: { knowledge: 5 }, newCards: [] }
      ]
    },
    {
      id: 'factory_work',
      name: '进工厂',
      icon: '🏭',
      description: '没有学历，你跟着老乡来到工厂。流水线上的日子，机械而漫长。',
      ageRange: [16, 22],
      energyCost: 2,
      probability: 0.9,
      forceEvent: true,
      requireFlags: ['no_college'],
      choices: [
        { text: '埋头苦干，努力存钱', effects: { wealth: 10, health: -5, happiness: -5 }, setFlag: 'factory_worker', newCards: [] },
        { text: '边打工边自学', effects: { wealth: 5, knowledge: 8, happiness: -3 }, setFlag: 'self_learner', newCards: [] },
        { text: '学一门手艺', effects: { creativity: 8, wealth: 5 }, setFlag: 'craftsman', addDream: { id: 'master_craft', name: '成为手艺人', icon: '🔧', difficulty: 45 } }
      ]
    },
    {
      id: 'self_taught_start',
      name: '自学之路',
      icon: '💻',
      description: '虽然没上大学，但你在网上发现了大量免费的学习资源。',
      ageRange: [16, 22],
      energyCost: 2,
      probability: 0.8,
      requireFlags: ['no_college'],
      choices: [
        { text: '自学编程', effects: { knowledge: 10, creativity: 5 }, setFlag: 'self_learner', addDream: { id: 'programmer', name: '成为程序员', icon: '💻', difficulty: 55 } },
        { text: '自学设计', effects: { creativity: 10, knowledge: 3 }, setFlag: 'self_learner', addDream: { id: 'designer', name: '成为设计师', icon: '🎨', difficulty: 50 } },
        { text: '太难了，还是先打工', effects: { wealth: 5 }, setFlag: 'factory_worker', newCards: [] }
      ]
    },
    {
      id: 'thesis_pressure',
      name: '论文压力',
      icon: '📄',
      description: '研究生的论文deadline越来越近，导师的要求越来越高...',
      ageRange: [23, 28],
      energyCost: 2,
      probability: 0.8,
      requireFlags: ['graduate_study'],
      choices: [
        { text: '通宵达旦写论文', effects: { knowledge: 10, health: -5, happiness: -5 }, riskChance: 0.2, risk: { health: -8, desc: '身体扛不住了...' }, setFlag: 'thesis_done' },
        { text: '和导师坦诚沟通', effects: { knowledge: 5, social: 3 }, newCards: [] },
        { text: '考虑放弃学术', effects: { happiness: -8 }, setFlag: 'quit_academia', newCards: [] }
      ]
    },
    {
      id: 'academic_opportunity',
      name: '学术交流机会',
      icon: '🌐',
      description: '你的研究引起了学术界的注意，获得了参加国际学术会议的邀请。',
      ageRange: [23, 30],
      energyCost: 2,
      probability: 0.7,
      requireFlags: ['graduate_study'],
      requirements: { knowledge: 45 },
      choices: [
        { text: '抓住机会！', effects: { knowledge: 12, social: 5, fame: 5 }, newCards: [] },
        { text: '太紧张了，下次吧', effects: { happiness: -3 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 职业线 (Chain Events - Career) ============
    // =================================================================
    {
      id: 'corporate_politics',
      name: (state) => state.flags.corporate ? '办公室暗流' : '职场风波',
      icon: '🏢',
      description: (state) => {
        if (state.flags.corporate) return '大公司里，表面平静下暗流涌动。领导之间的派系斗争，你被卷了进去...';
        return '职场上的人际关系让你感到复杂...';
      },
      ageRange: [26, 45],
      energyCost: 2,
      probability: 0.7,
      requireFlags: ['corporate'],
      choices: [
        { text: '谨慎站队', effects: { social: 5, happiness: -5 }, riskChance: 0.4, risk: { social: -10, happiness: -10, desc: '站错了队，被边缘化...' }, successEffects: { wealth: 10, fame: 3 } },
        { text: '保持中立不参与', effects: { happiness: -3 }, newCards: [] },
        { text: '受不了了，考虑跳槽', effects: { happiness: -5 }, setFlag: 'want_leave_corporate', newCards: [] }
      ]
    },
    {
      id: 'corporate_promotion_chance',
      name: '晋升答辩',
      icon: '📊',
      description: '公司的晋升通道打开了，你有机会升到管理层。但竞争者不少...',
      ageRange: [28, 48],
      energyCost: 3,
      probability: 0.6,
      requireFlags: ['corporate'],
      choices: [
        { text: '全力争取', effects: { knowledge: 5, social: 5 }, riskChance: 0.35, risk: { happiness: -8, desc: '输给了一个能力不如你但更会来事的人...' }, successEffects: { wealth: 15, fame: 5 }, setFlag: 'corporate_manager' },
        { text: '做好本职就行', effects: { happiness: 3, health: 3 }, newCards: [] },
        { text: '这不是我想要的', effects: { creativity: 5 }, newCards: [] }
      ]
    },
    {
      id: 'burnout_996',
      name: '996的代价',
      icon: '😩',
      description: (state) => {
        if (state.flags.corporate_manager) return '作为管理层，你不仅自己加班，还得带着整个团队加班。身体和精神都在透支...';
        return '连续几个月的高强度加班，你感觉自己快要被掏空了...';
      },
      ageRange: [26, 45],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      requireFlags: ['corporate'],
      choices: [
        { text: '咬牙坚持', effects: { wealth: 8, health: -10, happiness: -8 }, setFlag: 'health_neglect', addStatus: { id: 'burnout', name: '过劳', icon: '😩', desc: '身心俱疲', duration: 3 } },
        { text: '学会说不，减少加班', effects: { health: 5, happiness: 5, wealth: -3 }, newCards: [] },
        { text: '裸辞！人生不该这样', effects: { happiness: 10, wealth: -10 }, setFlag: 'quit_corporate', newCards: [] }
      ]
    },
    {
      id: 'civil_servant_stable',
      name: '体制内的日子',
      icon: '🏛️',
      description: '公务员的生活稳定而规律。朝九晚五，旱涝保收。但你偶尔会望着窗外发呆...',
      ageRange: [26, 50],
      energyCost: 1,
      probability: 0.6,
      requireFlags: ['civil_servant'],
      choices: [
        { text: '安于现状，享受稳定', effects: { happiness: 5, wealth: 5 }, newCards: [] },
        { text: '争取晋升', effects: { social: 8, knowledge: 3 }, riskChance: 0.4, risk: { happiness: -5, desc: '晋升之路比想象中难...' }, successEffects: { fame: 5, wealth: 8 }, setFlag: 'civil_promoted' },
        { text: '发展副业', effects: { creativity: 5, wealth: 5 }, riskChance: 0.3, risk: { wealth: -5, happiness: -5, desc: '被发现了，挨了批评...' } }
      ]
    },
    {
      id: 'grey_area_test',
      name: '灰色地带',
      icon: '⚖️',
      description: '一个"朋友"带着礼品来找你办事，暗示事成之后会有感谢...',
      ageRange: [28, 50],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      requireFlags: ['civil_servant'],
      choices: [
        { text: '坚决拒绝', effects: { happiness: 5, social: -3 }, setFlag: 'civil_clean', newCards: [] },
        { text: '收下但不办事', effects: { wealth: 5 }, riskChance: 0.5, risk: { fame: -10, happiness: -15, desc: '被举报了！前途尽毁...' } },
        { text: '帮这个忙', effects: { wealth: 10, social: 5 }, riskChance: 0.3, risk: { fame: -20, happiness: -20, wealth: -30, desc: '东窗事发，受到了处分...' }, setFlag: 'civil_corrupt' }
      ]
    },
    {
      id: 'media_interview',
      name: '媒体专访',
      icon: '📺',
      description: '你创业成功的故事引起了媒体的关注，一家知名媒体想来采访你。',
      ageRange: [26, 50],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['startup_success'],
      choices: [
        { text: '大方分享创业故事', effects: { fame: 15, social: 10, happiness: 8 }, newCards: [] },
        { text: '低调拒绝', effects: { happiness: 3 }, newCards: [] }
      ]
    },
    {
      id: 'second_startup_idea',
      name: '二次创业',
      icon: '🚀',
      description: '第一次创业成功后，你又有了新的想法。这次规模更大、风险也更高...',
      ageRange: [28, 50],
      energyCost: 3,
      probability: 0.7,
      requireFlags: ['startup_success'],
      choices: [
        { text: '再次出击！', effects: { creativity: 10 }, riskChance: 0.4, risk: { wealth: -25, happiness: -15, desc: '第二次创业失败了，损失惨重...' }, successEffects: { wealth: 30, fame: 15 }, setFlag: 'serial_entrepreneur' },
        { text: '守住成果，稳定经营', effects: { wealth: 10, happiness: 5 }, newCards: [] },
        { text: '功成身退，做投资人', effects: { wealth: 15, fame: 5, happiness: 5 }, setFlag: 'investor', newCards: [] }
      ]
    },
    {
      id: 'debt_crisis',
      name: '债务危机',
      icon: '💸',
      description: '创业失败的后遗症来了。催债电话不断，信用卡逾期，夜里辗转难眠...',
      ageRange: [24, 45],
      energyCost: 0,
      probability: 0.9,
      forceEvent: true,
      requireFlags: ['startup_fail'],
      choices: [
        { text: '咬牙还债，打三份工', effects: { wealth: -5, health: -8, happiness: -10 }, setFlag: 'debt_struggling', newCards: [] },
        { text: '找家人朋友借钱周转', effects: { wealth: 5, social: -5 }, showIf: { bond: 'father' }, newCards: [] },
        { text: '申请破产，重新开始', effects: { wealth: -15, happiness: -5 }, setFlag: 'went_bankrupt', newCards: [] },
        { text: '深呼吸，制定还款计划', effects: { knowledge: 3, happiness: -5 }, newCards: [] }
      ]
    },
    {
      id: 'restart_courage',
      name: '东山再起的勇气',
      icon: '🌱',
      description: '经历了创业失败的痛苦，你在一个清晨突然想通了一些事...',
      ageRange: [25, 48],
      energyCost: 1,
      probability: 0.7,
      requireFlags: ['startup_fail'],
      minExperience: 20,
      choices: [
        { text: '从头再来！', effects: { creativity: 10, happiness: 10 }, setFlag: 'comeback_kid', addDream: { id: 'restart_business', name: '东山再起', icon: '🌅', difficulty: 65 } },
        { text: '找份稳定工作', effects: { wealth: 8, happiness: 5 }, setFlag: 'corporate', newCards: [] },
        { text: '换一条路走', effects: { creativity: 8, happiness: 5 }, newCards: [] }
      ]
    },
    {
      id: 'factory_promotion',
      name: '车间主任',
      icon: '🏭',
      description: '在工厂干了几年，因为踏实肯干，领导提议让你当车间主任。',
      ageRange: [20, 35],
      energyCost: 1,
      probability: 0.7,
      requireFlags: ['factory_worker'],
      choices: [
        { text: '接受，好好干', effects: { wealth: 10, social: 5, fame: 3 }, setFlag: 'factory_leader', newCards: [] },
        { text: '不想当管理，继续做技术', effects: { knowledge: 5, wealth: 5 }, newCards: [] }
      ]
    },
    {
      id: 'self_taught_breakthrough',
      name: '草根逆袭',
      icon: '💡',
      description: (state) => {
        if (state.flags.self_learner) return '自学编程/设计多年的你，终于接到了第一个大单子！没有学历证明不了什么，作品才是最好的简历。';
        return '凭借多年积累的经验，你在行业里渐渐有了名气。';
      },
      ageRange: [22, 35],
      energyCost: 2,
      probability: 0.6,
      requireFlags: ['self_learner'],
      choices: [
        { text: '全力以赴！', effects: { wealth: 15, knowledge: 8, happiness: 10, fame: 5 }, setFlag: 'self_made', newCards: [] },
        { text: '稳扎稳打', effects: { wealth: 8, knowledge: 5, happiness: 5 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 感情线 (Chain Events - Romance) ============
    // =================================================================
    {
      id: 'newlywed_life',
      name: '新婚燕尔',
      icon: '💑',
      description: '结婚后的日子，从浪漫归于平淡，但又有了新的甜蜜...',
      ageRange: [24, 40],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['married'],
      requireBonds: ['lover'],
      choices: [
        { text: '用心经营小家', effects: { happiness: 10, social: 5 }, modifyBond: { id: 'lover', intimacy: 10 }, newCards: [] },
        { text: '各忙各的，周末一起', effects: { happiness: 5, wealth: 5 }, newCards: [] },
        { text: '发现生活习惯差异很大', effects: { happiness: -5 }, modifyBond: { id: 'lover', intimacy: -5 }, addStatus: { id: 'newlywed_friction', name: '磨合期', icon: '💢', desc: '婚后磨合中', duration: 2 } }
      ]
    },
    {
      id: 'family_pressure_child',
      name: '催生压力',
      icon: '👶',
      description: '双方父母开始频繁暗示："什么时候要孩子呀？"过年回家更是无处可逃...',
      ageRange: [26, 40],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['married'],
      excludeFlags: ['has_child'],
      choices: [
        { text: '顺其自然吧', effects: { happiness: -3 }, newCards: [] },
        { text: '坚持丁克', effects: { happiness: 3, social: -5 }, setFlag: 'dink', newCards: [] },
        { text: '确实想要个孩子了', effects: { happiness: 5 }, setFlag: 'want_child', newCards: [] }
      ]
    },
    {
      id: 'seven_year_itch',
      name: '七年之痒',
      icon: '💔',
      description: '结婚多年，激情消退，生活变成了例行公事。你们已经很久没有认真聊天了...',
      ageRange: [32, 50],
      energyCost: 2,
      probability: 0.5,
      requireFlags: ['married'],
      requireBonds: ['lover'],
      choices: [
        { text: '安排一次旅行，重燃爱火', effects: { happiness: 10, wealth: -8 }, modifyBond: { id: 'lover', intimacy: 15 }, newCards: [] },
        { text: '坦诚地谈一次', effects: { social: 5, happiness: 3 }, modifyBond: { id: 'lover', intimacy: 8 }, newCards: [] },
        { text: '就这样吧，过日子嘛', effects: { happiness: -5 }, modifyBond: { id: 'lover', intimacy: -10 }, newCards: [] },
        { text: '开始怀疑这段婚姻', effects: { happiness: -10 }, modifyBond: { id: 'lover', intimacy: -15 }, addStatus: { id: 'marriage_doubt', name: '婚姻迷茫', icon: '💭', desc: '这真是我想要的吗', duration: 3 } }
      ]
    },
    {
      id: 'single_life_freedom',
      name: '一个人的自由',
      icon: '🌊',
      description: '离婚后，你重新拥有了完全属于自己的生活。空荡荡的房间，有时自由，有时孤独...',
      ageRange: [28, 55],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['divorced'],
      excludeBonds: ['lover'],
      choices: [
        { text: '享受自由，好好爱自己', effects: { happiness: 10, creativity: 8 }, newCards: [] },
        { text: '投入工作忘掉痛苦', effects: { wealth: 10, knowledge: 5, happiness: -3 }, newCards: [] },
        { text: '有些夜晚还是很难熬', effects: { happiness: -8 }, addStatus: { id: 'loneliness', name: '孤独', icon: '🌙', desc: '深夜的寂寞', duration: 3 } }
      ]
    },
    {
      id: 'second_love_chance',
      name: '二春',
      icon: '🌸',
      description: '你以为不会再心动了，但在一个普通的午后，有个人的笑容让你重新相信了爱情...',
      ageRange: [30, 60],
      energyCost: 2,
      probability: 0.5,
      requireFlags: ['divorced'],
      excludeBonds: ['lover'],
      choices: [
        { text: '勇敢地再爱一次', effects: { happiness: 12, social: 5 }, addBond: { id: 'lover', name: '新的爱人', icon: '❤️', intimacy: 65 }, setFlag: 'second_marriage' },
        { text: '保持朋友关系', effects: { social: 5, happiness: 3 }, newCards: [] },
        { text: '不了，一个人也挺好', effects: { happiness: 5, creativity: 3 }, newCards: [] }
      ]
    },
    {
      id: 'mother_in_law',
      name: '婆媳/翁婿关系',
      icon: '👵',
      description: '和伴侣的父母之间，总有些说不清道不明的微妙关系...',
      ageRange: [27, 50],
      energyCost: 1,
      probability: 0.5,
      requireFlags: ['married'],
      choices: [
        { text: '尊重包容，以和为贵', effects: { social: 5, happiness: -3 }, modifyBond: { id: 'lover', intimacy: 5 }, newCards: [] },
        { text: '保持边界，减少接触', effects: { happiness: 3 }, modifyBond: { id: 'lover', intimacy: -3 }, newCards: [] },
        { text: '爆发矛盾', effects: { happiness: -10, social: -5 }, modifyBond: { id: 'lover', intimacy: -10 }, newCards: [] }
      ]
    },
    {
      id: 'old_couple_warmth',
      name: '老来伴',
      icon: '🤝',
      description: '年纪大了，两个人坐在一起，不说话也觉得很安心。',
      ageRange: [60, 78],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      requireFlags: ['married'],
      requireBonds: ['lover'],
      excludeFlags: ['divorced'],
      choices: [
        { text: '握着她/他的手', effects: { happiness: 15 }, modifyBond: { id: 'lover', intimacy: 15 }, newCards: [] },
        { text: '一起回忆过去', effects: { happiness: 10, social: 5 }, modifyBond: { id: 'lover', intimacy: 10 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 子女/家庭线 (Chain Events - Family) ============
    // =================================================================
    {
      id: 'child_first_words',
      name: '孩子的第一句话',
      icon: '👶',
      description: '有一天，孩子突然喊出了第一声"爸爸"/"妈妈"。你激动得差点哭了。',
      ageRange: [28, 45],
      energyCost: 0,
      probability: 0.8,
      forceEvent: true,
      requireFlags: ['has_child'],
      requireBonds: ['child'],
      choices: [
        { text: '抱起孩子转圈圈', effects: { happiness: 15 }, modifyBond: { id: 'child', intimacy: 10 }, newCards: [] },
        { text: '录下来发给所有亲友', effects: { happiness: 10, social: 5 }, newCards: [] }
      ]
    },
    {
      id: 'parenting_dilemma',
      name: '育儿分歧',
      icon: '🤔',
      description: '关于孩子的教育，你和伴侣的意见完全不同。一个要鸡娃，一个要快乐教育...',
      ageRange: [30, 48],
      energyCost: 1,
      probability: 0.6,
      requireFlags: ['has_child'],
      choices: [
        { text: '给孩子报很多兴趣班', effects: { wealth: -10, knowledge: 3 }, modifyBond: { id: 'child', intimacy: -5 }, newCards: [] },
        { text: '让孩子自由成长', effects: { happiness: 5 }, modifyBond: { id: 'child', intimacy: 10 }, newCards: [] },
        { text: '和伴侣商量一个折中方案', effects: { social: 5, happiness: 3 }, showIf: { bond: 'lover' }, modifyBond: { id: 'lover', intimacy: 5 }, newCards: [] },
        { text: '自己一个人做决定', effects: { happiness: -3 }, newCards: [] }
      ]
    },
    {
      id: 'child_rebel_age',
      name: '孩子的叛逆期',
      icon: '😤',
      description: '孩子开始顶嘴、关门、不愿意和你说话。你突然理解了当年你的父母...',
      ageRange: [40, 55],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['has_child'],
      requireBonds: ['child'],
      choices: [
        { text: '试着理解，给孩子空间', effects: { social: 5, happiness: -3 }, modifyBond: { id: 'child', intimacy: 5 }, newCards: [] },
        { text: '严厉管教', effects: { happiness: -5 }, modifyBond: { id: 'child', intimacy: -15 }, newCards: [] },
        { text: '写一封信给孩子', effects: { creativity: 5, happiness: 3 }, modifyBond: { id: 'child', intimacy: 8 }, newCards: [] },
        { text: '想起自己当年也是这样', effects: { happiness: 5 }, newCards: [] }
      ]
    },
    {
      id: 'child_gaokao',
      name: '孩子高考',
      icon: '📝',
      description: '轮到你的孩子走进高考考场了。你在校门外等待，手心全是汗...',
      ageRange: [45, 58],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['has_child'],
      requireBonds: ['child'],
      choices: [
        { text: '在门口默默等待', effects: { happiness: 5 }, modifyBond: { id: 'child', intimacy: 5 }, newCards: [] },
        { text: '给孩子发条鼓励消息', effects: { social: 3, happiness: 3 }, modifyBond: { id: 'child', intimacy: 8 }, newCards: [] },
        { text: '紧张得坐立难安', effects: { happiness: -5, health: -3 }, newCards: [] }
      ]
    },
    {
      id: 'child_marriage',
      name: '孩子结婚',
      icon: '💒',
      description: '孩子要结婚了。看着台上的他/她，你既开心又不舍...',
      ageRange: [50, 65],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      requireFlags: ['has_child'],
      requireBonds: ['child'],
      choices: [
        { text: '开心地祝福', effects: { happiness: 12, social: 5, wealth: -10 }, newCards: [] },
        { text: '偷偷抹眼泪', effects: { happiness: 8 }, newCards: [] },
        { text: '叮嘱孩子好好过日子', effects: { social: 5, happiness: 5 }, modifyBond: { id: 'child', intimacy: 10 }, newCards: [] }
      ]
    },
    {
      id: 'child_career_worry',
      name: '操心孩子的前途',
      icon: '😟',
      description: '孩子毕业了，工作的事让你操碎了心...',
      ageRange: [45, 60],
      energyCost: 1,
      probability: 0.5,
      requireFlags: ['has_child'],
      choices: [
        { text: '动用人脉帮孩子', effects: { social: -5, wealth: -5 }, showIf: { minSocial: 30 }, setFlag: 'helped_child_career', newCards: [] },
        { text: '让孩子自己闯', effects: { happiness: -3 }, modifyBond: { id: 'child', intimacy: -3 }, newCards: [] },
        { text: '给孩子经济支持', effects: { wealth: -10, happiness: 3 }, newCards: [] },
        { text: '孩子能行的，相信他/她', effects: { happiness: 5 }, modifyBond: { id: 'child', intimacy: 5 }, newCards: [] }
      ]
    },
    {
      id: 'care_vs_work',
      name: '照顾老人还是工作',
      icon: '⚖️',
      description: '父母病了需要人照顾，但你的工作也正在关键期。两边都放不下...',
      ageRange: [35, 55],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['parent_sick'],
      choices: [
        { text: '请假回去照顾', effects: { wealth: -10, social: 5, happiness: -5 }, modifyBond: { id: 'mother', intimacy: 15 }, newCards: [] },
        { text: '请护工，自己常回去看', effects: { wealth: -8, happiness: -3 }, newCards: [] },
        { text: '让兄弟姐妹多分担', effects: { social: -5, happiness: -5 }, newCards: [] },
        { text: '实在分身乏术...', effects: { happiness: -12 }, modifyBond: { id: 'father', intimacy: -10 }, addStatus: { id: 'guilt', name: '愧疚', icon: '😔', desc: '对父母的愧疚', duration: 3 } }
      ]
    },
    {
      id: 'parent_farewell',
      name: '最后的告别',
      icon: '🕯️',
      description: '病床前，父亲/母亲握着你的手，用尽最后的力气微笑了一下...',
      ageRange: [40, 65],
      energyCost: 0,
      probability: 0.6,
      forceEvent: true,
      requireFlags: ['parent_sick'],
      choices: [
        { text: '紧紧握住那只手', effects: { happiness: -15, social: 5 }, removeBond: 'father', newCards: [] },
        { text: '"谢谢你，爸/妈"', effects: { happiness: -10 }, removeBond: 'mother', newCards: [] },
        { text: '没能赶到最后一面...', effects: { happiness: -20 }, removeBond: 'father', addStatus: { id: 'deep_regret', name: '终生遗憾', icon: '💔', desc: '没能见到最后一面', duration: 8 } }
      ]
    },
    {
      id: 'poverty_drive',
      name: '穷人家的孩子早当家',
      icon: '💪',
      description: '从小的清贫让你比同龄人更早成熟。你暗暗发誓要改变命运...',
      ageRange: [12, 25],
      energyCost: 1,
      probability: 0.7,
      requireFlags: ['poor_family_origin'],
      choices: [
        { text: '拼命读书，知识改变命运', effects: { knowledge: 12, happiness: -3 }, newCards: [] },
        { text: '早早出去打工帮家里', effects: { wealth: 8, social: 5, knowledge: -3 }, newCards: [] },
        { text: '把不甘心化为动力', effects: { creativity: 8, happiness: 5 }, addDream: { id: 'escape_poverty', name: '改变命运', icon: '🌟', difficulty: 60 } }
      ]
    },
    {
      id: 'inferiority_shadow',
      name: '自卑的阴影',
      icon: '😞',
      description: '在同学们谈论旅游、名牌、零花钱的时候，你总是默默地低下头...',
      ageRange: [10, 22],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      requireFlags: ['poor_family_origin'],
      choices: [
        { text: '化自卑为力量', effects: { knowledge: 5, creativity: 3 }, newCards: [] },
        { text: '假装不在意', effects: { happiness: -5 }, addStatus: { id: 'inferiority', name: '自卑', icon: '😞', desc: '内心深处的不安', duration: 5 } },
        { text: '找到真正的朋友', effects: { social: 8, happiness: 5 }, showIf: { bond: 'bestfriend' }, modifyBond: { id: 'bestfriend', intimacy: 10 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 健康线 (Chain Events - Health) ============
    // =================================================================
    {
      id: 'midlife_health_issue',
      name: '中年体检异常',
      icon: '🏥',
      description: '年轻时不注意身体的后果来了。医生表情凝重地看着你的体检报告...',
      ageRange: [38, 55],
      energyCost: 0,
      probability: 0.8,
      forceEvent: true,
      requireFlags: ['health_neglect'],
      excludeStatus: ['serious_illness'],
      choices: [
        { text: '立刻开始调养', effects: { health: -5, wealth: -10 }, setFlag: 'health_conscious', addStatus: { id: 'under_treatment', name: '治疗中', icon: '💊', desc: '按时吃药复查', duration: 5 } },
        { text: '还是不当回事', effects: { health: -15 }, setFlag: 'serious_illness_diagnosed', addStatus: { id: 'serious_illness', name: '重疾', icon: '🏥', desc: '病情在恶化', duration: 8 } },
        { text: '改变生活方式', effects: { health: 5, happiness: -5, wealth: -5 }, setFlag: 'health_conscious', newCards: [] }
      ]
    },
    {
      id: 'healthy_aging',
      name: '健康的馈赠',
      icon: '🌳',
      description: '多年坚持锻炼和健康饮食的你，身体状态比同龄人好很多。',
      ageRange: [55, 75],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['health_conscious'],
      choices: [
        { text: '带着好身体继续做想做的事', effects: { health: 10, happiness: 10 }, newCards: [] },
        { text: '去爬山/跑马拉松！', effects: { health: 5, happiness: 12, fame: 3 }, newCards: [] },
        { text: '感恩，也鼓励别人运动', effects: { social: 8, happiness: 8 }, newCards: [] }
      ]
    },
    {
      id: 'illness_worsen',
      name: '病情恶化',
      icon: '🏥',
      description: '尽管治疗了，病情还是在恶化。医生说需要住院...',
      ageRange: [40, 75],
      energyCost: 0,
      probability: 0.7,
      forceEvent: true,
      requireFlags: ['serious_illness_diagnosed'],
      choices: [
        { text: '积极治疗，不放弃', effects: { health: -10, wealth: -15, happiness: -5 }, riskChance: 0.3, risk: { health: -15, desc: '治疗效果不好...' }, successEffects: { health: 10, happiness: 5 } },
        { text: '保守治疗，顺其自然', effects: { health: -8, happiness: -3 }, newCards: [] },
        { text: '趁还能动，做想做的事', effects: { health: -5, happiness: 10, creativity: 5 }, newCards: [] }
      ]
    },
    {
      id: 'illness_recovery',
      name: '奇迹般康复',
      icon: '🌈',
      description: '经过漫长的治疗，你的病情奇迹般地好转了。劫后余生，你对生命有了全新的理解。',
      ageRange: [40, 75],
      energyCost: 0,
      probability: 0.4,
      forceEvent: true,
      requireFlags: ['serious_illness_diagnosed'],
      choices: [
        { text: '珍惜每一天', effects: { health: 10, happiness: 15 }, setFlag: 'health_conscious', newCards: [] },
        { text: '去做一直想做的事', effects: { happiness: 12, creativity: 10 }, setFlag: 'health_conscious', newCards: [] }
      ]
    },
    {
      id: 'exercise_habit',
      name: '坚持锻炼',
      icon: '🏃',
      description: '你已经坚持跑步/健身好几年了，身体越来越好。',
      ageRange: [25, 60],
      energyCost: 1,
      probability: 0.4,
      excludeStatus: ['serious_illness'],
      excludeFlags: ['health_neglect'],
      choices: [
        { text: '继续坚持', effects: { health: 8, happiness: 5 }, setFlag: 'health_conscious', newCards: [] },
        { text: '偷懒了一段时间', effects: { health: -3, happiness: 3 }, newCards: [] }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 梦想线 (Chain Events - Dreams) ============
    // =================================================================
    {
      id: 'painter_exhibition',
      name: '画展开幕',
      icon: '🖼️',
      description: '你的个人画展终于开幕了！多年的坚持，终于等来了这一天。',
      ageRange: [20, 70],
      energyCost: 1,
      probability: 0.9,
      requireFlags: ['dream_painter_complete'],
      choices: [
        { text: '激动地和每位观众交流', effects: { happiness: 15, social: 10, fame: 10 }, newCards: [] },
        { text: '安静地站在角落看着', effects: { happiness: 12, creativity: 5 }, newCards: [] },
        { text: '继续创作更好的作品', effects: { creativity: 12, happiness: 8 }, addDream: { id: 'masterpiece', name: '创作杰作', icon: '🎨', difficulty: 80 } }
      ]
    },
    {
      id: 'book_signing',
      name: '新书签售会',
      icon: '📚',
      description: '你的书出版了！看着读者排队等你签名的长龙，你觉得一切都值了。',
      ageRange: [25, 75],
      energyCost: 1,
      probability: 0.9,
      requireFlags: ['dream_write_book_complete'],
      choices: [
        { text: '和每位读者认真聊几句', effects: { happiness: 15, social: 10, fame: 10 }, newCards: [] },
        { text: '已经在构思下一本了', effects: { creativity: 12, happiness: 8 }, addDream: { id: 'second_book', name: '写第二本书', icon: '📖', difficulty: 50 } },
        { text: '把版税捐出去', effects: { social: 8, fame: 5, happiness: 8 }, newCards: [] }
      ]
    },
    {
      id: 'business_empire',
      name: '事业版图',
      icon: '🏢',
      description: '从小小的创业梦想到如今的商业版图，你成了行业内的传奇人物。',
      ageRange: [30, 60],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['dream_entrepreneur_complete'],
      choices: [
        { text: '继续扩张', effects: { wealth: 20, fame: 10, health: -5 }, newCards: [] },
        { text: '回馈社会，做公益', effects: { social: 15, happiness: 10, fame: 8, wealth: -10 }, newCards: [] },
        { text: '培养接班人', effects: { social: 8, happiness: 8, knowledge: 5 }, newCards: [] }
      ]
    },
    {
      id: 'music_performance',
      name: '登台演出',
      icon: '🎵',
      description: '学了这么久的乐器，你终于站上了舞台。灯光亮起的那一刻，心跳到了嗓子眼...',
      ageRange: [15, 70],
      energyCost: 1,
      probability: 0.8,
      requireFlags: ['dream_musician_complete'],
      choices: [
        { text: '完美演出！', effects: { happiness: 15, fame: 8, social: 5 }, riskChance: 0.2, risk: { happiness: -5, desc: '紧张忘了几个音...' } },
        { text: '享受音乐本身', effects: { happiness: 12, creativity: 8 }, newCards: [] }
      ]
    },
    {
      id: 'dream_obstacle',
      name: (state) => {
        const dream = state.holdingCards.find(c => c.type === 'dream');
        return dream ? `${dream.name}遇到瓶颈` : '梦想的阻碍';
      },
      icon: '🚧',
      description: (state) => {
        const dream = state.holdingCards.find(c => c.type === 'dream');
        if (dream) return `你在追梦的路上遇到了困难。${dream.name}的进度停滞不前，你开始怀疑自己...`;
        return '追梦的路上遇到了挫折...';
      },
      ageRange: [15, 65],
      energyCost: 1,
      probability: 0.3,
      choices: [
        { text: '咬牙坚持', effects: { happiness: -5, creativity: 5 }, newCards: [] },
        { text: '调整方向', effects: { creativity: 8, knowledge: 3 }, newCards: [] },
        { text: '放弃算了', effects: { happiness: -8 }, addStatus: { id: 'dream_doubt', name: '自我怀疑', icon: '❓', desc: '还要继续吗', duration: 2 } }
      ]
    },
    {
      id: 'dream_boost',
      name: '梦想加速器',
      icon: '🚀',
      description: '一个偶然的机会，让你离梦想更近了一大步！',
      ageRange: [15, 65],
      energyCost: 0,
      probability: 0.2,
      forceEvent: true,
      choices: [
        { text: '抓住机会全力以赴！', effects: { happiness: 10, creativity: 8, knowledge: 5 }, newCards: [] },
        { text: '稳步推进', effects: { happiness: 5, creativity: 5 }, newCards: [] }
      ]
    },
    {
      id: 'childhood_dream_old',
      name: '童年的梦想',
      icon: '⭐',
      description: (state) => {
        if (state.flags.dream_astronaut_complete) return '小时候想当宇航员的梦想虽然没实现，但你仰望星空时，觉得这一路走来也很精彩。';
        if (state.flags.science_track) return '小时候对星空的好奇，最终引导你走上了理科的道路。虽然没去太空，但你用另一种方式探索了宇宙的奥秘。';
        return '小时候你曾经仰望星空，幻想去太空。如今回想起来，那份纯真的梦想让你微笑...';
      },
      ageRange: [60, 78],
      energyCost: 0,
      probability: 0.4,
      forceEvent: true,
      choices: [
        { text: '梦想不一定要实现才有意义', effects: { happiness: 12, creativity: 5 }, newCards: [] },
        { text: '有些遗憾', effects: { happiness: 3 }, addStatus: { id: 'childhood_nostalgia', name: '童心', icon: '⭐', desc: '想起了小时候', duration: 2 } }
      ]
    },

    // =================================================================
    // ============ 链条事件 — 回忆线 (Memory Events - Old Age) ============
    // =================================================================
    {
      id: 'memory_youth_choice',
      name: '回忆年少',
      icon: '🌅',
      description: (state) => {
        if (state.flags.science_track) return '翻到了当年的理科课本，上面密密麻麻的笔记让你回到了那个拼命学习的夏天...';
        if (state.flags.arts_track) return '偶然看到了高中时写的作文，那时候的文字虽然稚嫩，却充满了激情和对世界的好奇...';
        if (state.flags.art_track) return '在柜子深处发现了年少时的画作/曲谱。那时候画得虽然不好，但每一笔都是热爱...';
        return '回忆起了年少的时光，那时候的日子简单而纯粹...';
      },
      ageRange: [62, 78],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '那时候真好啊', effects: { happiness: 8, creativity: 3 }, newCards: [] },
        { text: '现在也不差', effects: { happiness: 10 }, newCards: [] },
        { text: '给后辈讲讲那些故事', effects: { social: 5, happiness: 5 }, showIf: { bond: 'child' }, modifyBond: { id: 'child', intimacy: 5 }, newCards: [] }
      ]
    },
    {
      id: 'memory_career_path',
      name: '回望事业',
      icon: '🏢',
      description: (state) => {
        if (state.flags.corporate_manager) return '从职场小白到管理层，一路走来不容易。那些加班的夜晚，那些艰难的决定...';
        if (state.flags.civil_servant) return '在体制内干了一辈子，虽然不轰轰烈烈，但也踏踏实实...';
        if (state.flags.startup_success || state.flags.serial_entrepreneur) return '创业的那些年，是你人生中最刺激的日子。成功也好，失败也罢，都是宝贵的经历。';
        if (state.flags.self_made) return '没有学历，全靠自己拼出来的。想当年多少人看不起你，如今都刮目相看...';
        if (state.flags.factory_worker || state.flags.factory_leader) return '在工厂的那些年，虽然辛苦，但学到了什么叫脚踏实地...';
        return '回望自己的工作生涯，有得有失，但总算没有虚度...';
      },
      ageRange: [63, 78],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '值了', effects: { happiness: 10 }, newCards: [] },
        { text: '有些遗憾...', effects: { happiness: 3, creativity: 5 }, newCards: [] },
        { text: '写进回忆录里', effects: { creativity: 8, happiness: 8 }, showIf: { minKnowledge: 30 }, addDream: { id: 'memoir', name: '写回忆录', icon: '📖', difficulty: 40 } }
      ]
    },
    {
      id: 'memory_love_life',
      name: '回忆爱情',
      icon: '💕',
      description: (state) => {
        if (state.flags.married && !state.flags.divorced) return '和老伴一路走来，吵过、哭过、笑过。如今回想起来，最珍贵的不过是那些平淡的日常。';
        if (state.flags.divorced && state.flags.second_marriage) return '经历了一次失败的婚姻，又勇敢地爱了一次。感情的路上摔过跤，但从没后悔爱过。';
        if (state.flags.divorced) return '那段婚姻虽然没走到最后，但它教会了你很多。如今释然了，一个人也能活得很好。';
        return '回想起年轻时的感情故事，嘴角不由得上扬...';
      },
      ageRange: [64, 78],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      choices: [
        { text: '爱过就不后悔', effects: { happiness: 12 }, newCards: [] },
        { text: '最美不过夕阳红', effects: { happiness: 8, social: 5 }, showIf: { bond: 'lover' }, modifyBond: { id: 'lover', intimacy: 10 }, newCards: [] },
        { text: '往事如风', effects: { happiness: 5, creativity: 5 }, newCards: [] }
      ]
    },
    {
      id: 'memory_gratitude',
      name: '感恩之心',
      icon: '🙏',
      description: '回顾这一生，你突然对很多人、很多事心怀感激。那些帮助过你的人，那些给你温暖的瞬间...',
      ageRange: [65, 80],
      energyCost: 0,
      probability: 0.4,
      forceEvent: true,
      minExperience: 50,
      choices: [
        { text: '给每个重要的人打个电话', effects: { happiness: 15, social: 10 }, newCards: [] },
        { text: '在心里默默感谢', effects: { happiness: 12 }, newCards: [] },
        { text: '写一封感谢信', effects: { happiness: 10, creativity: 5, social: 5 }, newCards: [] }
      ]
    },
    {
      id: 'life_summary_content',
      name: '知足常乐',
      icon: '☀️',
      description: (state) => {
        const happy = state.attributes.happiness >= 60;
        const wealthy = state.attributes.wealth >= 50;
        const social = state.attributes.social >= 50;
        if (happy && wealthy && social) return '你拥有幸福的家庭、充足的财富、可靠的朋友。回首一生，你觉得自己是个幸运的人。';
        if (happy) return '虽然人生不完美，但你一路走来心中充满阳光。这就够了。';
        if (wealthy) return '物质上你不缺什么，但有时候想想，钱买不到的东西才是最珍贵的。';
        return '一生不长，有遗憾也有收获。你学会了和自己和解。';
      },
      ageRange: [70, 80],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      minExperience: 60,
      choices: [
        { text: '人生无悔', effects: { happiness: 15 }, newCards: [] },
        { text: '还想再活一次', effects: { happiness: 8, creativity: 5 }, newCards: [] },
        { text: '平平淡淡才是真', effects: { happiness: 10 }, newCards: [] }
      ]
    },

    // 父母生病事件 (触发 parent_sick flag 用于后续链条)
    {
      id: 'parents_getting_sick',
      name: '父母生病',
      icon: '🏥',
      description: '父亲/母亲的身体越来越差了，最近经常跑医院...',
      ageRange: [35, 55],
      energyCost: 0,
      probability: 0.5,
      forceEvent: true,
      requireBonds: ['mother'],
      excludeFlags: ['parent_sick'],
      choices: [
        { text: '赶紧带去大医院检查', effects: { wealth: -10, happiness: -5 }, setFlag: 'parent_sick', newCards: [] },
        { text: '先吃点药看看', effects: { happiness: -3 }, riskChance: 0.4, risk: { happiness: -10, desc: '拖延耽误了治疗...' }, setFlag: 'parent_sick' },
        { text: '请最好的医生', effects: { wealth: -15, happiness: -3 }, showIf: { minWealth: 40 }, setFlag: 'parent_sick', newCards: [] }
      ]
    }
  ],

  // Get available events for current age
  // 支持深度条件过滤: flags, bonds, status, resources, dreams, experience
  getAvailableEvents(age) {
    return this.events.filter(e => {
      if (age < e.ageRange[0] || age > e.ageRange[1]) return false;
      if (GameState.usedEvents.has(e.id) && !e.repeatable) return false;

      // 基础属性需求
      if (e.requirements) {
        for (const [attr, min] of Object.entries(e.requirements)) {
          if ((GameState.attributes[attr] || 0) < min) return false;
        }
      }

      // 必须有这些 flag
      if (e.requireFlags) {
        for (const flag of e.requireFlags) {
          if (!GameState.flags[flag]) return false;
        }
      }

      // 不能有这些 flag
      if (e.excludeFlags) {
        for (const flag of e.excludeFlags) {
          if (GameState.flags[flag]) return false;
        }
      }

      // 必须有这些羁绊
      if (e.requireBonds) {
        for (const bondId of e.requireBonds) {
          if (!GameState.permanentCards.some(c => c.bondId === bondId)) return false;
        }
      }

      // 不能有这些羁绊
      if (e.excludeBonds) {
        for (const bondId of e.excludeBonds) {
          if (GameState.permanentCards.some(c => c.bondId === bondId)) return false;
        }
      }

      // 必须有这些状态
      if (e.requireStatus) {
        for (const statusId of e.requireStatus) {
          if (!GameState.hasStatus(statusId)) return false;
        }
      }

      // 不能有这些状态
      if (e.excludeStatus) {
        for (const statusId of e.excludeStatus) {
          if (GameState.hasStatus(statusId)) return false;
        }
      }

      // 必须有这些资源
      if (e.requireResources) {
        for (const resId of e.requireResources) {
          if (!GameState.holdingCards.some(c => c.resourceId === resId)) return false;
        }
      }

      // 必须有这些进行中梦想
      if (e.requireDreams) {
        for (const dreamId of e.requireDreams) {
          if (!GameState.holdingCards.some(c => c.type === 'dream' && c.dreamId === dreamId)) return false;
        }
      }

      // 隐藏属性门槛
      if (e.minExperience !== undefined) {
        if ((GameState.hidden.experience || 0) < e.minExperience) return false;
      }

      return true;
    });
  },

  // Draw events for this turn
  drawEvents(age) {
    const available = this.getAvailableEvents(age);
    const drawCount = GameState.getDrawCount();

    // Separate forced and optional events
    const forced = available.filter(e => e.forceEvent && Utils.rand() < e.probability);
    const optional = available.filter(e => !e.forceEvent);

    // Weight by probability
    const weighted = optional.filter(e => Utils.rand() < e.probability);
    const selected = Utils.randPickN(weighted, drawCount - forced.length);

    const allEvents = [...forced, ...selected];

    // Mark used
    allEvents.forEach(e => {
      if (!e.repeatable) GameState.usedEvents.add(e.id);
    });

    return allEvents.map(e => this.createDynamicEventCard(e));
  },

  // 创建支持动态文本的事件卡片
  createDynamicEventCard(eventData) {
    // 解析动态文本
    const resolvedName = typeof eventData.name === 'function'
      ? eventData.name(GameState) : eventData.name;
    const resolvedDesc = typeof eventData.description === 'function'
      ? eventData.description(GameState) : eventData.description;

    // 过滤条件选项
    const resolvedChoices = (eventData.choices || []).filter(choice => {
      if (!choice.showIf) return true;
      return this.checkShowIf(choice.showIf);
    });

    // 确保至少有一个选项（兜底）
    if (resolvedChoices.length === 0) {
      resolvedChoices.push({ text: '顺其自然', effects: {}, newCards: [] });
    }

    const resolved = {
      ...eventData,
      name: resolvedName,
      description: resolvedDesc,
      choices: resolvedChoices
    };

    return Cards.createEventCard(resolved);
  },

  // 检查选项的显示条件
  checkShowIf(cond) {
    if (cond.flag && !GameState.flags[cond.flag]) return false;
    if (cond.resource && !GameState.holdingCards.some(c => c.resourceId === cond.resource)) return false;
    if (cond.bond && !GameState.permanentCards.some(c => c.bondId === cond.bond)) return false;
    if (cond.status && !GameState.hasStatus(cond.status)) return false;
    if (cond.minWealth !== undefined && GameState.attributes.wealth < cond.minWealth) return false;
    if (cond.minKnowledge !== undefined && GameState.attributes.knowledge < cond.minKnowledge) return false;
    if (cond.minHealth !== undefined && GameState.attributes.health < cond.minHealth) return false;
    if (cond.minSocial !== undefined && GameState.attributes.social < cond.minSocial) return false;
    if (cond.excludeFlag && GameState.flags[cond.excludeFlag]) return false;
    return true;
  }
};
