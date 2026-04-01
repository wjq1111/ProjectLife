# 《一生》HTML → Godot 4 完全复刻迁移计划

## 一、迁移概览

### 1.1 目标

将纯前端 HTML/CSS/JS 实现的《一生》完全复刻到 Godot 4，包括：
- 所有视觉效果（背景渐变、卡牌样式、动画、粒子）
- 所有交互逻辑（点击、拖拽、弹窗）
- 所有游戏系统（事件、链条、梦想、羁绊、属性、结局）
- 中文字体渲染

### 1.2 技术选型

| 项目 | 选择 | 理由 |
|------|------|------|
| 引擎版本 | Godot 4.x | GDScript 成熟，UI 系统强大 |
| 语言 | GDScript | 与引擎深度集成，开发效率高 |
| 渲染 | 2D | 纯 UI 游戏无需 3D |
| UI 方案 | Control 节点树 | 复刻 HTML 布局最自然的方式 |
| 分辨率 | 1280×720 基准 | 手机竖屏可后续适配 |
| 中文字体 | 思源黑体 / 微软雅黑 | 打包 .ttf 作为主题字体 |

### 1.3 工作量估算

| 模块 | 预计工时 | 难度 |
|------|---------|------|
| 项目骨架 + 场景结构 | 4h | ★☆☆ |
| 全局状态 (GameState) | 3h | ★☆☆ |
| 卡牌系统 + 渲染 | 8h | ★★☆ |
| 事件系统 + 数据库 | 6h | ★★☆ |
| 链条系统 | 4h | ★★☆ |
| 梦想系统 | 3h | ★☆☆ |
| 羁绊系统 | 4h | ★★☆ |
| UI 界面复刻 (全部画面) | 12h | ★★★ |
| 拖拽交互 | 4h | ★★☆ |
| 动画 + 粒子 | 6h | ★★☆ |
| 结局系统 + 雷达图 | 4h | ★★☆ |
| 主题样式 (颜色/字体/间距) | 6h | ★★☆ |
| 联调测试 | 6h | ★★☆ |
| **总计** | **~70h** | |

---

## 二、项目结构

```
ALifetime/
├── project.godot
├── assets/
│   ├── fonts/
│   │   ├── NotoSansSC-Regular.ttf       # 思源黑体 Regular
│   │   ├── NotoSansSC-Bold.ttf          # 思源黑体 Bold
│   │   └── NotoSansSC-Light.ttf         # 思源黑体 Light (标题用)
│   ├── themes/
│   │   ├── main_theme.tres              # 全局主题
│   │   ├── card_themes/                 # 6种卡牌子主题
│   │   │   ├── identity.tres
│   │   │   ├── event.tres
│   │   │   ├── resource.tres
│   │   │   ├── dream.tres
│   │   │   ├── bond.tres
│   │   │   └── status.tres
│   │   └── button_themes/
│   │       ├── primary.tres
│   │       ├── choice.tres
│   │       └── option.tres
│   └── audio/                           # 预留音效目录
│       ├── card_deal.wav
│       ├── card_discard.wav
│       ├── success.wav
│       ├── fail.wav
│       └── notification.wav
├── scenes/
│   ├── main.tscn                        # 入口场景 (SceneManager)
│   ├── screens/
│   │   ├── title_screen.tscn            # 标题画面
│   │   ├── birth_screen.tscn            # 出生选择
│   │   ├── game_screen.tscn             # 游戏主画面
│   │   └── review_screen.tscn           # 人生回顾
│   ├── ui/
│   │   ├── card.tscn                    # 卡牌通用场景 (实例化)
│   │   ├── choice_modal.tscn            # 选择弹窗
│   │   ├── dream_modal.tscn             # 梦想弹窗
│   │   ├── notification.tscn            # 通知提示
│   │   ├── top_bar.tscn                 # 顶栏
│   │   ├── status_bar.tscn             # 状态栏
│   │   ├── attributes_panel.tscn        # 属性面板
│   │   ├── diary_panel.tscn             # 日记面板
│   │   └── radar_chart.tscn             # 雷达图 (自绘)
│   └── effects/
│       ├── particles.tscn               # 粒子特效
│       └── screen_shake.tscn            # 震屏
├── scripts/
│   ├── autoload/
│   │   ├── game_state.gd                # 全局状态 (AutoLoad)
│   │   ├── event_db.gd                  # 事件数据库 (AutoLoad)
│   │   ├── event_chains.gd              # 事件链系统 (AutoLoad)
│   │   └── audio_manager.gd             # 音效管理 (AutoLoad)
│   ├── systems/
│   │   ├── cards.gd                     # 卡牌工厂
│   │   ├── dreams.gd                    # 梦想系统
│   │   ├── bonds.gd                     # 羁绊系统
│   │   └── review.gd                    # 结局系统
│   ├── screens/
│   │   ├── title_screen.gd
│   │   ├── birth_screen.gd
│   │   ├── game_screen.gd              # 主循环入口
│   │   └── review_screen.gd
│   ├── ui/
│   │   ├── card_ui.gd                  # 卡牌 UI 控制
│   │   ├── choice_modal.gd             # 选择弹窗控制
│   │   ├── dream_modal.gd
│   │   ├── notification_ui.gd
│   │   ├── top_bar.gd
│   │   ├── radar_chart.gd              # 自绘雷达图
│   │   └── drag_drop.gd                # 拖拽管理
│   └── data/
│       ├── events_childhood.gd          # 事件数据 (按阶段拆分)
│       ├── events_youth.gd
│       ├── events_young_adult.gd
│       ├── events_middle_age.gd
│       ├── events_mature.gd
│       ├── events_elderly.gd
│       ├── events_cross_age.gd
│       ├── events_chain_education.gd
│       ├── events_chain_career.gd
│       ├── events_chain_romance.gd
│       ├── events_chain_family.gd
│       ├── events_chain_health.gd
│       ├── events_chain_dream.gd
│       ├── events_chain_memory.gd
│       └── chain_rules.gd              # 链条触发规则
└── resources/
    ├── event_data.gd                    # EventData 自定义 Resource 类
    ├── choice_data.gd                   # ChoiceData 自定义 Resource 类
    ├── card_data.gd                     # CardData 自定义 Resource 类
    └── chain_rule.gd                    # ChainRule 自定义 Resource 类
```

---

## 三、AutoLoad 全局单例

### 3.1 注册顺序

```
project.godot → [autoload]
GameState   = "res://scripts/autoload/game_state.gd"
EventDB     = "res://scripts/autoload/event_db.gd"
EventChains = "res://scripts/autoload/event_chains.gd"
AudioMgr    = "res://scripts/autoload/audio_manager.gd"
```

### 3.2 GameState (`game_state.gd`)

对应 JS: `gameState.js`

```gdscript
extends Node

# === 信号 (替代 JS 的直接 DOM 操作) ===
signal age_changed(age: int)
signal energy_changed(current: int, max_val: int)
signal attribute_changed(attr: String, value: int)
signal flag_set(flag_name: String)
signal diary_added(entry: Dictionary)
signal status_added(status: Dictionary)
signal status_removed(status_id: String)
signal bond_added(bond: Dictionary)
signal bond_removed(bond_id: String)
signal game_over()

# === 核心状态 ===
var age: int = 0
var max_age: int = 80
var turn: int = 0

var energy: int = 3
var max_energy: int = 3

# 六维属性 {String: int}
var attributes: Dictionary = {
    "knowledge": 10, "creativity": 10, "wealth": 10,
    "health": 80, "social": 10, "happiness": 60
}

# 隐藏属性
var hidden: Dictionary = {
    "luck": 50, "experience": 0, "fame": 0
}

# 出生配置
var birth_family: String = "ordinary"
var birth_personality: String = "balanced"

# 卡牌区域
var permanent_cards: Array[Dictionary] = []   # 身份+羁绊
var holding_cards: Array[Dictionary] = []     # 资源+梦想
var event_cards: Array[Dictionary] = []       # 本回合事件
var status_cards: Array[Dictionary] = []      # 当前状态

var active_dreams: Array[Dictionary] = []
var diary: Array[Dictionary] = []             # [{age, text, important}]
var key_moments: Array[Dictionary] = []
var flags: Dictionary = {}                    # {flag_name: true}
var used_events: Dictionary = {}              # {event_id: true} (代替 JS Set)
var scheduled_events: Array[Dictionary] = []

# === 方法 (与 JS 版一一对应) ===
func init_game(family: String, personality: String) -> void: ...
func calculate_energy() -> void: ...
func has_status(status_id: String) -> bool: ...
func modify_attr(attr: String, delta: int) -> void: ...
func apply_effects(effects: Dictionary) -> void: ...
func spend_energy(amount: int) -> bool: ...
func add_diary(text: String, important: bool = false) -> void: ...
func set_flag(key: String, value = true) -> void: ...
func get_flag(key: String): ...
func is_alive() -> bool: ...
func get_draw_count() -> int: ...
func advance_turn() -> void: ...
```

**JS → GDScript 映射要点:**
- `Set` → `Dictionary` (Godot 无 Set，用 Dict 的 key 判断)
- 直接 DOM 操作 → 改为 emit `signal`，UI 节点 connect 响应
- `Math.random()` → `randf()`
- `Math.floor()` → `int()` 或 `floori()`
- `Utils.clamp()` → `clampi()`
- `Utils.randInt()` → `randi_range()`

### 3.3 EventDB (`event_db.gd`)

对应 JS: `events.js`

```gdscript
extends Node

var events: Array[Dictionary] = []

func _ready():
    # 按阶段加载事件数据
    events.append_array(EventsChildhood.get_events())
    events.append_array(EventsYouth.get_events())
    # ...

func get_available_events(age: int) -> Array[Dictionary]:
    return events.filter(func(e):
        if age < e.age_range[0] or age > e.age_range[1]: return false
        if e.id in GameState.used_events and not e.get("repeatable", false): return false
        # requireFlags / excludeFlags / requireBonds / ...
        # (与 JS 版逻辑完全一致)
        return true
    )

func draw_events(age: int) -> Array[Dictionary]: ...
func check_show_if(cond: Dictionary) -> bool: ...
```

**事件数据结构 (Dictionary):**

```gdscript
# 静态文本事件
{
    "id": "first_friend",
    "name": "交到朋友",
    "icon": "👦",
    "description": "幼儿园里，有个小朋友...",
    "age_range": [3, 6],
    "energy_cost": 1,
    "probability": 0.8,
    "force_event": false,
    "choices": [
        {"text": "开心地一起玩", "effects": {"social": 5, "happiness": 5}},
        {"text": "害羞地躲开", "effects": {"creativity": 3}}
    ]
}

# 动态文本事件 (用 Callable)
{
    "id": "corporate_politics",
    "name": func(state): return "办公室暗流" if state.flags.get("corporate") else "职场风波",
    "description": func(state):
        if state.flags.get("corporate"): return "大公司里，暗流涌动..."
        return "职场上的人际关系...",
    # ...
}
```

**JS函数字段 → GDScript Callable:**

JS 的 `name: (state) => ...` 在 GDScript 中用 lambda/Callable：
```gdscript
# 解析动态文本
func resolve_text(value, state) -> String:
    if value is Callable:
        return value.call(state)
    return str(value)
```

### 3.4 EventChains (`event_chains.gd`)

对应 JS: `chains.js`，逻辑完全平移，无需特殊适配。

---

## 四、场景结构详细设计

### 4.1 main.tscn — 场景管理器

```
Main (Node)
├── SceneContainer (Control) [anchors: full rect]
│   ├── TitleScreen (实例化 title_screen.tscn)
│   ├── BirthScreen (实例化 birth_screen.tscn)   [visible=false]
│   ├── GameScreen  (实例化 game_screen.tscn)     [visible=false]
│   └── ReviewScreen (实例化 review_screen.tscn)  [visible=false]
├── ChoiceModal (实例化 choice_modal.tscn)         [visible=false, z_index=100]
├── DreamModal  (实例化 dream_modal.tscn)          [visible=false, z_index=100]
├── Notification (实例化 notification.tscn)        [z_index=200]
└── ParticleLayer (CanvasLayer) [layer=10]
    └── Particles (实例化 particles.tscn)
```

画面切换 (对应 JS `UI.showScreen()`):
```gdscript
func show_screen(screen_name: String):
    for child in scene_container.get_children():
        child.visible = false
    get_node("SceneContainer/" + screen_name).visible = true
```

### 4.2 title_screen.tscn — 标题画面

```
TitleScreen (Control) [anchors: full rect]
├── Background (ColorRect / TextureRect)
│   # 渐变: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
│   # 用 ShaderMaterial 实现对角渐变
├── CenterContainer
│   └── VBoxContainer [alignment: center]
│       ├── TitleLabel (Label)
│       │   # text: "一 生"
│       │   # font_size: 96px (≈6rem)
│       │   # font: NotoSansSC-Light
│       │   # letter_spacing: 32 (≈2rem)
│       │   # color: white
│       │   # shadow: offset(0,4), color rgba(0,0,0,0.3), size 20
│       ├── SubtitleLabel (Label)
│       │   # text: "A Lifetime"
│       │   # font_size: 24px (≈1.5rem)
│       │   # modulate.a: 0.8
│       ├── TaglineLabel (Label)
│       │   # text: "不是为了赢，而是为了"活过""
│       │   # font_size: 18px (≈1.1rem)
│       │   # italic
│       │   # modulate.a: 0.6
│       ├── Spacer (Control) [min_size.y: 40]
│       └── StartButton (Button)
│           # text: "开始新的一生"
│           # theme: primary_button
└── ParticlesContainer (Control) [anchors: full rect]
    # 脚本中创建浮动 Emoji Label 节点
```

**标题渐变背景 Shader:**
```glsl
// title_gradient.gdshader
shader_type canvas_item;
uniform vec4 color_a : source_color = vec4(0.4, 0.494, 0.918, 1.0); // #667eea
uniform vec4 color_b : source_color = vec4(0.463, 0.294, 0.635, 1.0); // #764ba2

void fragment() {
    float t = UV.x * 0.7071 + UV.y * 0.7071; // 135度对角
    COLOR = mix(color_a, color_b, t);
}
```

### 4.3 birth_screen.tscn — 出生选择

```
BirthScreen (Control) [anchors: full rect]
├── Background (ColorRect) [ShaderMaterial: 暖橙渐变]
│   # #ffecd2 → #fcb69f
├── ScrollContainer [anchors: full rect, margin 20]
│   └── VBoxContainer [alignment: center]
│       ├── HeadingLabel "你的故事即将开始..."
│       │   # font_size: 32px, color: #5d4037
│       ├── Spacer [20px]
│       ├── FamilySection (VBoxContainer)
│       │   ├── SectionLabel "家庭背景"
│       │   │   # font_size: 20px, color: #795548
│       │   └── FamilyButtons (HBoxContainer) [separation: 10]
│       │       ├── BtnOrdinary "普通家庭" [data="ordinary", selected=true]
│       │       ├── BtnWealthy "富裕家庭"  [data="wealthy"]
│       │       ├── BtnPoor "清贫家庭"     [data="poor"]
│       │       └── BtnSingle "单亲家庭"   [data="single"]
│       ├── Spacer [20px]
│       ├── PersonalitySection (VBoxContainer)
│       │   ├── SectionLabel "性格倾向"
│       │   └── PersonalityButtons (HBoxContainer)
│       │       ├── BtnBalanced "均衡"     [data="balanced", selected=true]
│       │       ├── BtnCurious "好奇心强"  [data="curious"]
│       │       ├── BtnSocial "善于社交"   [data="social"]
│       │       └── BtnCreative "富有创造力" [data="creative"]
│       ├── Spacer [30px]
│       └── GoButton "呱呱坠地" [theme: primary_button]
```

**选项按钮样式:**
```
常态: background #fffef5, border 2px #bcaaa4, border_radius 25px
悬停: border #8d6e63, 上移 2px
选中: background #8d6e63, text white
```

### 4.4 game_screen.tscn — 游戏主画面 (核心)

```
GameScreen (Control) [anchors: full rect]
├── Background (ColorRect) [ShaderMaterial: 年龄段渐变, 2s tween 切换]
├── TopBar (实例化 top_bar.tscn)
│   # 固定顶部, 高 60px
│   # background: rgba(255,255,255,0.85) + blur
│   # border_bottom: 1px rgba(0,0,0,0.08)
│   ├── HBox
│   │   ├── AgeLabel "🎂 0岁" [font_size: 21px, bold]
│   │   ├── PhaseLabel "童年" [font_size: 14px, bg: rgba(0,0,0,0.05), radius: 12]
│   │   ├── Spacer [expand]
│   │   ├── EnergySection
│   │   │   ├── Label "⚡ 精力:"
│   │   │   ├── EnergyBar (ProgressBar) [120×20px, radius: 10]
│   │   │   │   # fill gradient: #f39c12 → #e67e22
│   │   │   └── EnergyText "3/3"
│   │   ├── Spacer [expand]
│   │   ├── TurnLabel "📅 第 1/80 年" [font_size: 15px]
│   │   ├── BtnAttributes "📊" [btn_small]
│   │   └── BtnDiary "📖" [btn_small]
│
├── GameBoard (VBoxContainer) [expand, 12px padding, 8px separation, scroll]
│   ├── PermanentZone (PanelContainer) [min_height: 100]
│   │   # bg: rgba(255,255,255,0.3), 1px dashed border, radius: 12
│   │   ├── ZoneLabel "常驻区 (身份 & 羁绊)" [font_size: 13px, secondary color]
│   │   └── PermanentCards (HFlowContainer) [10px separation]
│   │       # 身份卡 + 羁绊卡实例
│   │
│   ├── HoldingZone (PanelContainer) [min_height: 100]
│   │   # bg: rgba(255,255,255,0.2), 1px dashed border
│   │   ├── ZoneLabel "持有区 (资源 & 梦想)"
│   │   └── HoldingCards (HFlowContainer)
│   │       # 资源卡 + 梦想卡实例
│   │
│   ├── ZoneDivider (Label)
│   │   # "📬 本年事件 — 拖拽到上方执行，或丢弃到下方"
│   │   # font_size: 14px, dashed border top+bottom
│   │
│   ├── EventZone (PanelContainer) [min_height: 120]
│   │   # bg: rgba(255,255,255,0.25)
│   │   └── EventCards (HFlowContainer)
│   │       # 本回合事件卡实例
│   │
│   └── ActionZone (HBoxContainer)
│       ├── DiscardArea (PanelContainer)
│       │   # "🗑️ 放弃 / 拒绝"
│       │   # 2px dashed #e74c3c border, radius: 12
│       │   # min_height: 50px
│       └── EndTurnButton "▶ 结束本年"
│           # theme: primary_button, min_width: 160
│
├── StatusBar (VBoxContainer) [anchors: right-top, right: 10, top: 60]
│   # 状态标签列表
│
├── AttributesPanel (实例化 attributes_panel.tscn)
│   # anchors: right, 380px wide, full height
│   # visible=false, slide-in 动画
│
└── DiaryPanel (实例化 diary_panel.tscn)
    # 同 AttributesPanel
```

### 4.5 review_screen.tscn — 人生回顾

```
ReviewScreen (Control) [anchors: full rect]
├── Background (ColorRect) [ShaderMaterial]
│   # linear-gradient(135deg, #2c3e50 0%, #3498db 50%, #e74c3c 100%)
├── ScrollContainer [margins: 40]
│   └── VBoxContainer [alignment: center]
│       ├── TitleLabel "回首一生"
│       │   # font_size: 40px, light weight, color: white, spacing: 8px
│       ├── TimelineSection (VBoxContainer)
│       │   # 走马灯: 时间线节点列表
│       ├── StatsPanel (PanelContainer)
│       │   # bg: rgba(255,255,255,0.1), radius: 16
│       ├── TagsFlow (HFlowContainer)
│       │   # 标签: bg rgba(255,255,255,0.15), border rgba(255,255,255,0.3), radius: 20
│       ├── RadarChart (实例化 radar_chart.tscn) [350×350]
│       ├── SummaryLabel (RichTextLabel)
│       │   # italic, font_size: 19px, alpha: 0.8
│       └── NewLifeButton "再活一次"
```

---

## 五、卡牌场景详细设计 (`card.tscn`)

### 5.1 场景树

```
CardUI (PanelContainer) [110×100 min_size, radius: 10]
├── VBoxContainer
│   ├── HeaderBar (ColorRect) [height: 20, full width, radius_tl: 8, radius_tr: 8]
│   │   └── TypeLabel (Label) [font_size: 10px, bold, white, centered]
│   ├── IconLabel (Label) [font_size: 29px, centered]
│   ├── NameLabel (Label) [font_size: 14px, bold, centered, autowrap]
│   ├── DetailLabel (Label) [font_size: 11px, secondary color, centered]
│   │   # 事件: description 截取30字
│   │   # 梦想: 进度百分比
│   │   # 羁绊: bondStatus
│   │   # 状态: description 截取25字
│   ├── ProgressBar (ProgressBar) [visible=梦想卡]
│   │   # height: 6, radius: 3, fill gradient: #9C27B0 → #e040fb
│   ├── IntimacyLabel (Label) [visible=羁绊卡]
│   │   # font_size: 11px, color: #e53935, hearts display
│   ├── AttrsGrid (GridContainer) [visible=身份卡, columns: 2]
│   │   # 6个属性 icon+value
│   └── ValueLabel (Label) [visible=资源卡]
│       # font_size: 12px, bold, color: #4CAF50
├── CostBadge (Label) [visible=事件卡, 绝对定位右上角]
│   # 24×24 circle, bg: #f39c12 (0EP: #e74c3c), white bold
├── ForceBadge (Label) [visible=强制事件, 绝对定位左上角]
│   # 22×22 circle, bg: #e74c3c, "!"
└── script: card_ui.gd
```

### 5.2 卡牌类型颜色映射

```gdscript
const CARD_COLORS = {
    "identity":  Color("#FFD700"),
    "event":     Color("#4A90D9"),
    "resource":  Color("#4CAF50"),
    "dream":     Color("#9C27B0"),
    "bond":      Color("#E53935"),
    "status":    Color("#9E9E9E")
}

const CARD_LABELS = {
    "identity": "身份", "event": "事件", "resource": "资源",
    "dream": "梦想", "bond": "羁绊", "status": "状态"
}
```

### 5.3 卡牌 Shader (边框发光)

```glsl
// card_glow.gdshader
shader_type canvas_item;
uniform vec4 glow_color : source_color = vec4(1, 0.84, 0, 1);
uniform float glow_intensity : hint_range(0, 1) = 0.3;

void fragment() {
    vec4 tex = texture(TEXTURE, UV);
    // 简单外发光: 边缘处混合 glow_color
    float edge = smoothstep(0.0, 0.05, min(UV.x, min(UV.y, min(1.0-UV.x, 1.0-UV.y))));
    float glow = (1.0 - edge) * glow_intensity;
    COLOR = mix(tex, glow_color, glow);
}
```

身份卡呼吸光效用 `AnimationPlayer`:
```
Track: ShaderMaterial:shader_parameter/glow_intensity
  Key 0s: 0.3
  Key 1.5s: 0.6
  Key 3s: 0.3
  Loop: true, 3s duration
```

### 5.4 卡牌悬停/拖拽动画

```gdscript
# card_ui.gd

func _on_mouse_entered():
    var tween = create_tween()
    tween.tween_property(self, "position:y", position.y - 4, 0.2)
    tween.parallel().tween_property(self, "rotation_degrees", 1.0, 0.2)
    z_index = 5

func _on_mouse_exited():
    var tween = create_tween()
    tween.tween_property(self, "position:y", original_y, 0.2)
    tween.parallel().tween_property(self, "rotation_degrees", 0.0, 0.2)
    z_index = 0

# 拖拽状态
func start_drag():
    modulate.a = 0.7
    scale = Vector2(1.05, 1.05)
    rotation_degrees = 3.0
    z_index = 100
```

---

## 六、弹窗场景详细设计

### 6.1 choice_modal.tscn — 事件选择弹窗

```
ChoiceModal (Control) [anchors: full rect, z_index: 100]
├── Overlay (ColorRect) [anchors: full rect]
│   # color: rgba(0,0,0,0.5)
│   # 点击关闭 (非强制事件)
├── ModalPanel (PanelContainer) [anchors: center, 500×auto, radius: 16]
│   # bg: white, shadow: 0 20px 60px rgba(0,0,0,0.3)
│   # 入场动画: scale 0.9→1, opacity 0→1, y+20→0, 0.3s ease
│   └── VBoxContainer [padding: 32px, separation: 12]
│       ├── TitleLabel (RichTextLabel)
│       │   # "{icon} {name}", font_size: 21px, bold
│       ├── DescriptionLabel (Label)
│       │   # font_size: 15px, autowrap, line_height: 1.5
│       ├── Separator [12px]
│       ├── ChoiceButtons (VBoxContainer) [separation: 8]
│       │   # 动态生成 ChoiceButton 实例
│       └── CancelButton (Button) [visible=非强制事件]
│           # text: "放弃这个事件"
│           # border_color: #e74c3c
```

**选择按钮结构:**

```
ChoiceButton (Button) [custom_minimum_size: 0×60]
# border: 2px #e0e0e0, radius: 12
# hover: border #667eea, bg #f8f9ff, translateX +5px
├── VBox
│   ├── ChoiceText (Label) "选项文字"
│   │   # font_size: 15px
│   ├── EffectsLabel (RichTextLabel)
│   │   # BBCode 彩色效果: [color=#27ae60]知识+5[/color] [color=#e74c3c]健康-3[/color]
│   │   # 风险: [color=#f39c12]⚠️ 风险40%[/color]
│   └── CostLabel (Label) [visible=cost>0]
│       # "消耗 ⚡{cost} 精力"
```

### 6.2 弹窗动画

```gdscript
# choice_modal.gd

func show_modal():
    visible = true
    # 遮罩淡入
    overlay.modulate.a = 0
    var tween = create_tween()
    tween.tween_property(overlay, "modulate:a", 1.0, 0.3)
    # 面板入场
    modal_panel.scale = Vector2(0.9, 0.9)
    modal_panel.modulate.a = 0
    modal_panel.position.y += 20
    tween.parallel().tween_property(modal_panel, "scale", Vector2.ONE, 0.3).set_ease(Tween.EASE_OUT)
    tween.parallel().tween_property(modal_panel, "modulate:a", 1.0, 0.3)
    tween.parallel().tween_property(modal_panel, "position:y", modal_panel.position.y - 20, 0.3)

func hide_modal():
    var tween = create_tween()
    tween.tween_property(self, "modulate:a", 0.0, 0.2)
    tween.tween_callback(func(): visible = false; modulate.a = 1.0)
```

---

## 七、拖拽系统设计

对应 JS: `dragDrop.js`

Godot 不使用 HTML5 拖拽 API，改用 `_gui_input` + 自定义拖拽状态机。

### 7.1 方案: Control._get_drag_data / _can_drop_data / _drop_data

```gdscript
# card_ui.gd — 卡牌侧

func _get_drag_data(_pos):
    if not card_data.get("draggable", true):
        return null
    # 创建拖拽预览
    var preview = self.duplicate()
    preview.modulate.a = 0.7
    preview.scale = Vector2(1.05, 1.05)
    set_drag_preview(preview)
    return card_data

# 各 Zone 场景脚本 — 接收侧

# discard_area.gd
func _can_drop_data(_pos, data) -> bool:
    return data is Dictionary and data.get("type") in ["event", "dream"]

func _drop_data(_pos, data):
    if data.type == "event":
        if data.get("force_event"):
            NotificationUI.show("这个事件无法拒绝！", "negative")
            return
        game_screen.discard_event(data)
    elif data.type == "dream":
        Dreams.abandon(data.id)

# permanent_zone.gd
func _can_drop_data(_pos, data) -> bool:
    return data is Dictionary and data.get("type") == "event"

func _drop_data(_pos, data):
    game_screen.show_event_choice(data)
```

### 7.2 拖拽区域高亮

```gdscript
# zone 的 _can_drop_data 返回 true 时
func _notification(what):
    if what == NOTIFICATION_DRAG_BEGIN:
        # 显示高亮边框
        add_theme_stylebox_override("panel", highlight_style)
    elif what == NOTIFICATION_DRAG_END:
        # 恢复原样式
        add_theme_stylebox_override("panel", normal_style)
```

---

## 八、动画与特效系统

### 8.1 卡牌发牌动画

对应 CSS: `cardDeal` — 从下方弹入，依次延迟

```gdscript
func deal_card_animation(card_node: Control, index: int):
    card_node.modulate.a = 0
    card_node.position.y += 50
    card_node.rotation_degrees = 10
    card_node.scale = Vector2(0.5, 0.5)

    var delay = index * 0.1  # 每张间隔 0.1s (CSS: 0.05~0.55)
    var tween = create_tween()
    tween.tween_interval(delay)
    tween.tween_property(card_node, "modulate:a", 1.0, 0.4).set_ease(Tween.EASE_OUT)
    tween.parallel().tween_property(card_node, "position:y", card_node.position.y - 50, 0.4)
    tween.parallel().tween_property(card_node, "rotation_degrees", 0.0, 0.4)
    tween.parallel().tween_property(card_node, "scale", Vector2.ONE, 0.4)
```

### 8.2 卡牌丢弃动画

对应 CSS: `cardDiscard`

```gdscript
func discard_card_animation(card_node: Control):
    var tween = create_tween()
    tween.tween_property(card_node, "modulate:a", 0.0, 0.4)
    tween.parallel().tween_property(card_node, "position:y", card_node.position.y + 50, 0.4)
    tween.parallel().tween_property(card_node, "rotation_degrees", -15.0, 0.4)
    tween.parallel().tween_property(card_node, "scale", Vector2(0.3, 0.3), 0.4)
    tween.tween_callback(card_node.queue_free)
```

### 8.3 屏幕震动

对应 CSS: `shake` — 0.4s 水平抖动

```gdscript
func screen_shake():
    var original_pos = game_screen.position
    var tween = create_tween()
    for i in range(5):
        var offset = Vector2(randf_range(-3, 3), 0)
        tween.tween_property(game_screen, "position", original_pos + offset, 0.04)
    tween.tween_property(game_screen, "position", original_pos, 0.04)
```

### 8.4 粒子特效 (Emoji 上浮)

对应 JS: `Utils.spawnParticles()`

**方案: 用脚本动态创建 Label 节点 + Tween**

```gdscript
# particles.gd

const EMOJIS_SUCCESS = ["✨", "💫", "🌟"]
const EMOJIS_TITLE = ["✨", "🌟", "💫", "🎵", "🌸", "🍃", "☁️", "⭐"]

func spawn_particles(pos: Vector2, emojis: Array = EMOJIS_SUCCESS, count: int = 5):
    for i in range(count):
        var label = Label.new()
        label.text = emojis[randi() % emojis.size()]
        label.position = pos + Vector2(randf_range(-30, 30), 0)
        label.add_theme_font_size_override("font_size", randi_range(12, 24))
        add_child(label)

        var tween = create_tween()
        tween.tween_property(label, "position:y", label.position.y - 100, 2.0).set_ease(Tween.EASE_OUT)
        tween.parallel().tween_property(label, "modulate:a", 0.0, 2.0).set_delay(0.5)
        tween.tween_callback(label.queue_free)

# 标题画面浮动粒子 (循环)
func spawn_title_particle():
    var label = Label.new()
    label.text = EMOJIS_TITLE[randi() % EMOJIS_TITLE.size()]
    label.position = Vector2(randf_range(50, 1230), 720)  # 从底部出发
    label.add_theme_font_size_override("font_size", randi_range(12, 24))
    add_child(label)

    var duration = randf_range(6, 12)
    var tween = create_tween()
    tween.tween_property(label, "position:y", -100, duration)
    tween.parallel().tween_property(label, "rotation_degrees", 720, duration)
    tween.tween_callback(label.queue_free)
```

### 8.5 通知提示

对应 CSS: `notifyIn` 动画

```gdscript
# notification_ui.gd

func show(text: String, type: String = "neutral", duration: float = 2.0):
    label.text = text
    match type:
        "positive": panel.modulate = Color("#27ae60")
        "negative": panel.modulate = Color("#e74c3c")
        _: panel.modulate = Color(0, 0, 0, 0.8)

    visible = true
    modulate.a = 0
    position.y -= 20

    var tween = create_tween()
    tween.tween_property(self, "modulate:a", 1.0, 0.3)
    tween.parallel().tween_property(self, "position:y", position.y + 20, 0.3)
    tween.tween_interval(duration)
    tween.tween_property(self, "modulate:a", 0.0, 0.3)
    tween.tween_callback(func(): visible = false)
```

---

## 九、雷达图自绘 (`radar_chart.gd`)

对应 JS: `Attributes.drawRadar()`

使用 `_draw()` 在 Control 上绘制：

```gdscript
extends Control

const ATTR_KEYS = ["knowledge", "creativity", "wealth", "health", "social", "happiness"]
const ATTR_COLORS = {
    "knowledge": Color("#3498db"),
    "creativity": Color("#9b59b6"),
    "wealth": Color("#f1c40f"),
    "health": Color("#e74c3c"),
    "social": Color("#2ecc71"),
    "happiness": Color("#e67e22")
}
const ATTR_ICONS = {
    "knowledge": "📚", "creativity": "🎨", "wealth": "💰",
    "health": "❤️", "social": "👥", "happiness": "😊"
}

var attrs: Dictionary = {}
var chart_size: float = 300.0

func set_attributes(a: Dictionary):
    attrs = a
    queue_redraw()

func _draw():
    var center = size / 2
    var radius = chart_size * 0.38
    var n = ATTR_KEYS.size()
    var angle_step = TAU / n
    var start_angle = -PI / 2  # 从顶部开始

    # 1. 画 5 层同心圆网格
    for ring in range(1, 6):
        var r = radius * ring / 5.0
        var points = PackedVector2Array()
        for i in range(n + 1):
            var angle = start_angle + angle_step * (i % n)
            points.append(center + Vector2(cos(angle), sin(angle)) * r)
        draw_polyline(points, Color(0, 0, 0, 0.1), 1.0)

    # 2. 画 6 条径向轴线
    for i in range(n):
        var angle = start_angle + angle_step * i
        var end_point = center + Vector2(cos(angle), sin(angle)) * radius
        draw_line(center, end_point, Color(0, 0, 0, 0.15), 1.0)

    # 3. 画数据多边形
    var data_points = PackedVector2Array()
    for i in range(n):
        var angle = start_angle + angle_step * i
        var value = attrs.get(ATTR_KEYS[i], 0) / 100.0
        data_points.append(center + Vector2(cos(angle), sin(angle)) * radius * value)

    # 填充半透明蓝色
    draw_colored_polygon(data_points, Color(0.4, 0.494, 0.918, 0.3))
    # 描边
    var outline = data_points.duplicate()
    outline.append(data_points[0])
    draw_polyline(outline, Color(0.4, 0.494, 0.918, 0.8), 2.0)

    # 4. 画顶点圆点
    for i in range(n):
        draw_circle(data_points[i], 4.0, ATTR_COLORS[ATTR_KEYS[i]])

    # 5. 画标签 (用 draw_string 或在场景中预放 Label 节点)
    var font = get_theme_default_font()
    for i in range(n):
        var angle = start_angle + angle_step * i
        var label_pos = center + Vector2(cos(angle), sin(angle)) * (radius + 25)
        var text = ATTR_ICONS[ATTR_KEYS[i]] + " " + str(attrs.get(ATTR_KEYS[i], 0))
        draw_string(font, label_pos - Vector2(20, -5), text, HORIZONTAL_ALIGNMENT_CENTER, -1, 13)
```

---

## 十、背景渐变 Shader 全集

### 10.1 通用双色对角渐变

```glsl
// gradient_2color.gdshader
shader_type canvas_item;
uniform vec4 color_a : source_color;
uniform vec4 color_b : source_color;
uniform float angle : hint_range(0, 360) = 135.0;

void fragment() {
    float rad = radians(angle);
    float t = dot(UV - 0.5, vec2(cos(rad), sin(rad))) + 0.5;
    t = clamp(t, 0.0, 1.0);
    COLOR = mix(color_a, color_b, t);
}
```

### 10.2 年龄段背景参数

```gdscript
const PHASE_GRADIENTS = {
    "childhood":  [Color("#ffecd2"), Color("#fcb69f")],
    "youth":      [Color("#a8edea"), Color("#fed6e3")],
    "youngAdult": [Color("#fbc2eb"), Color("#a6c1ee")],
    "middleAge":  [Color("#d4fc79"), Color("#96e6a1")],
    "mature":     [Color("#fda085"), Color("#f6d365")],
    "elderly":    [Color("#a18cd1"), Color("#667eea")]
    # 老年用三色渐变 (单独 shader 或中间色混合)
}
```

### 10.3 背景切换 Tween

```gdscript
func update_background(phase: String):
    var colors = PHASE_GRADIENTS[phase]
    var mat = background.material as ShaderMaterial
    var tween = create_tween().set_parallel(true)
    tween.tween_method(func(c): mat.set_shader_parameter("color_a", c),
        mat.get_shader_parameter("color_a"), colors[0], 2.0)
    tween.tween_method(func(c): mat.set_shader_parameter("color_b", c),
        mat.get_shader_parameter("color_b"), colors[1], 2.0)
```

---

## 十一、主题系统 (Theme)

### 11.1 全局主题 (`main_theme.tres`)

```
[Theme]
default_font = NotoSansSC-Regular.ttf
default_font_size = 14

# Label
Label/colors/font_color = #2c3e50
Label/font_sizes/font_size = 14

# Button (标准)
Button/styles/normal = StyleBoxFlat {
    bg_color: #fffef5,
    border_width: 2, border_color: #e0e0e0,
    corner_radius: 12,
    content_margin: 12, 32, 12, 32
}
Button/styles/hover = StyleBoxFlat {
    bg_color: #f8f9ff,
    border_color: #667eea,
    corner_radius: 12
}
Button/styles/pressed = StyleBoxFlat {
    bg_color: #eef0ff,
    border_color: #667eea,
    corner_radius: 12
}
Button/colors/font_color = #2c3e50
Button/font_sizes/font_size = 13

# PanelContainer
PanelContainer/styles/panel = StyleBoxFlat {
    bg_color: rgba(255,255,255,0.3),
    corner_radius: 12
}

# ScrollContainer (thin scrollbar)
ScrollContainer/styles/scroll = StyleBoxFlat { ... }
```

### 11.2 主按钮主题 (`primary.tres`)

```
Button/styles/normal = StyleBoxFlat {
    bg_color: #667eea,  # 或用 gradient texture
    corner_radius: 25,
    content_margin: 12, 32, 12, 32
}
Button/colors/font_color = white
Button/font_sizes/font_size = 14
```

### 11.3 卡牌主题 (6 套)

每种卡牌类型一套 `StyleBoxFlat`:

```
# event.tres
PanelContainer/styles/panel = StyleBoxFlat {
    bg_color: #fffef5,
    border_width: 2,
    border_color: #4A90D9,
    corner_radius: 10,
    shadow_color: rgba(74, 144, 217, 0.3),
    shadow_size: 8,
    shadow_offset: Vector2(0, 3)
}
```

---

## 十二、事件数据迁移方案

### 12.1 数据拆分策略

JS 的 `events.js` 单文件 115+ 事件 → GDScript 按阶段/链条拆为 14 个文件:

| GDScript 文件 | 对应 JS 事件范围 | 事件数 |
|---------------|-----------------|--------|
| `events_childhood.gd` | 童年 0-6 | ~8 |
| `events_youth.gd` | 少年 7-17 | ~12 |
| `events_young_adult.gd` | 青年 18-30 | ~14 |
| `events_middle_age.gd` | 壮年 31-50 | ~12 |
| `events_mature.gd` | 中年 51-65 | ~8 |
| `events_elderly.gd` | 老年 66-80 | ~8 |
| `events_cross_age.gd` | 跨年龄 | ~10 |
| `events_chain_education.gd` | 教育链条 | ~12 |
| `events_chain_career.gd` | 职业链条 | ~12 |
| `events_chain_romance.gd` | 感情链条 | ~10 |
| `events_chain_family.gd` | 家庭链条 | ~8 |
| `events_chain_health.gd` | 健康链条 | ~6 |
| `events_chain_dream.gd` | 梦想链条 | ~8 |
| `events_chain_memory.gd` | 回忆链条 | ~6 |

### 12.2 单个事件翻译示例

**JS:**
```javascript
{
  id: 'science_gaokao',
  name: '理科高考',
  icon: '🔬',
  description: '选了理科的你，面对着数理化的终极考验...',
  ageRange: [17, 19],
  energyCost: 3,
  probability: 1.0,
  forceEvent: true,
  requireFlags: ['science_track'],
  choices: [
    {
      text: '超常发挥！', effects: { knowledge: 15, happiness: 15 },
      requirements: { knowledge: 45 },
      setFlag: 'good_university',
      addResource: { id: 'diploma_good', name: '重点理工大学', icon: '🎓', value: '985理工' }
    },
    { text: '稳定发挥', effects: { knowledge: 8, happiness: 5 }, setFlag: 'normal_university',
      addResource: { id: 'diploma', name: '大学学历', icon: '🎓', value: '理科本科' } },
    ...
  ]
}
```

**GDScript:**
```gdscript
# events_chain_education.gd
static func get_events() -> Array[Dictionary]:
    return [
        {
            "id": "science_gaokao",
            "name": "理科高考",
            "icon": "🔬",
            "description": "选了理科的你，面对着数理化的终极考验...",
            "age_range": [17, 19],
            "energy_cost": 3,
            "probability": 1.0,
            "force_event": true,
            "require_flags": ["science_track"],
            "choices": [
                {
                    "text": "超常发挥！",
                    "effects": {"knowledge": 15, "happiness": 15},
                    "requirements": {"knowledge": 45},
                    "set_flag": "good_university",
                    "add_resource": {"id": "diploma_good", "name": "重点理工大学", "icon": "🎓", "value": "985理工"}
                },
                {
                    "text": "稳定发挥",
                    "effects": {"knowledge": 8, "happiness": 5},
                    "set_flag": "normal_university",
                    "add_resource": {"id": "diploma", "name": "大学学历", "icon": "🎓", "value": "理科本科"}
                },
                # ...
            ]
        },
        # ...
    ]
```

### 12.3 动态文本翻译

**JS:**
```javascript
name: (state) => state.flags.corporate ? '办公室暗流' : '职场风波',
```

**GDScript:**
```gdscript
"name": func(state): return "办公室暗流" if state.flags.get("corporate") else "职场风波",
```

解析时统一调用:
```gdscript
func resolve(value, state = GameState):
    if value is Callable:
        return value.call(state)
    return value
```

### 12.4 字段命名转换表

JS 的 camelCase → GDScript 的 snake_case:

| JS | GDScript |
|----|----------|
| `ageRange` | `age_range` |
| `energyCost` | `energy_cost` |
| `forceEvent` | `force_event` |
| `riskChance` | `risk_chance` |
| `successEffects` | `success_effects` |
| `successSetFlag` | `success_set_flag` |
| `riskSetFlag` | `risk_set_flag` |
| `requireFlags` | `require_flags` |
| `excludeFlags` | `exclude_flags` |
| `requireBonds` | `require_bonds` |
| `excludeBonds` | `exclude_bonds` |
| `requireStatus` | `require_status` |
| `excludeStatus` | `exclude_status` |
| `requireResources` | `require_resources` |
| `requireDreams` | `require_dreams` |
| `minExperience` | `min_experience` |
| `addBond` | `add_bond` |
| `modifyBond` | `modify_bond` |
| `removeBond` | `remove_bond` |
| `addDream` | `add_dream` |
| `addResource` | `add_resource` |
| `addStatus` | `add_status` |
| `setFlag` | `set_flag` |
| `setFlags` | `set_flags` |
| `showIf` | `show_if` |
| `newCards` | (删除，Godot 版不需要空数组占位) |
| `bondId` | `bond_id` |
| `dreamId` | `dream_id` |
| `statusId` | `status_id` |
| `resourceId` | `resource_id` |
| `eventId` | `event_id` |
| `bondType` | `bond_type` |
| `bondStatus` | `bond_status` |
| `intimacy` | `intimacy` |
| `expiryIdle` | `expiry_idle` |
| `consecutiveIdle` | `consecutive_idle` |

---

## 十三、信号架构 (替代 DOM 操作)

JS 版直接操作 DOM，Godot 版用信号解耦数据层和 UI 层：

### 13.1 GameState 发出的信号

```gdscript
signal age_changed(age: int)
signal energy_changed(current: int, max_val: int)
signal attribute_changed(attr: String, value: int)
signal flag_set(flag_name: String)
signal diary_added(entry: Dictionary)
signal status_added(status: Dictionary)
signal status_removed(status_id: String)
signal bond_added(bond: Dictionary)
signal bond_removed(bond_id: String)
signal dream_completed(dream_id: String)
signal dream_progress(dream_id: String, progress: float)
signal game_over()
signal phase_changed(phase_name: String)
```

### 13.2 UI 连接信号

```gdscript
# top_bar.gd
func _ready():
    GameState.age_changed.connect(_on_age_changed)
    GameState.energy_changed.connect(_on_energy_changed)

func _on_age_changed(age: int):
    age_label.text = "🎂 %d岁" % age
    phase_label.text = Utils.get_phase_name(age)

func _on_energy_changed(current: int, max_val: int):
    energy_text.text = "%d/%d" % [current, max_val]
    energy_bar.value = float(current) / max_val * 100
```

### 13.3 game_screen.gd 主循环

```gdscript
# game_screen.gd — 对应 JS main.js 的 Game 对象

func start_turn():
    if not GameState.is_alive():
        end_game()
        return

    top_bar.update_display()

    # 链条系统
    EventChains.check_triggers(GameState.age, GameState.flags)
    var chain_events = EventChains.get_scheduled_events(GameState.age)
    var memory_events = EventChains.generate_memory_events(GameState.age)

    # 抽卡
    var drawn_events = EventDB.draw_events(GameState.age)
    var bond_events = Bonds.generate_bond_events()

    # 合并
    GameState.event_cards = []
    GameState.event_cards.append_array(chain_events)
    GameState.event_cards.append_array(memory_events)
    GameState.event_cards.append_array(drawn_events)
    GameState.event_cards.append_array(bond_events)

    render_board()
    process_forced_events()

func end_turn():
    # 检查未完成的强制事件
    var forced = GameState.event_cards.filter(func(c): return c.get("force_event"))
    if forced.size() > 0:
        NotificationUI.show("还有强制事件需要处理！", "negative")
        show_event_choice(forced[0])
        return

    GameState.event_cards.clear()
    Dreams.end_turn_decay()
    Bonds.end_turn_process()
    natural_changes()
    GameState.advance_turn()

    if not GameState.is_alive():
        end_game()
        return

    start_turn()
```

---

## 十四、实施步骤 (按周排序)

### 第 1 周: 骨架 + 状态 + 画面切换

| 天 | 任务 | 产出 |
|----|------|------|
| D1 | 创建 Godot 项目，导入字体，创建全局主题 | `project.godot`, `main_theme.tres`, 字体文件 |
| D2 | 实现 `game_state.gd` 全局单例 (所有属性+方法+信号) | `game_state.gd` |
| D3 | 搭建 `main.tscn` + 4 个画面场景骨架 + 画面切换 | 4 个 `.tscn` + `main.gd` |
| D4 | 实现标题画面 (渐变背景+标题+粒子+按钮) | `title_screen.tscn/.gd` |
| D5 | 实现出生选择画面 (选项按钮+选中状态+开始游戏) | `birth_screen.tscn/.gd` |

### 第 2 周: 卡牌 + 事件 + 核心循环

| 天 | 任务 | 产出 |
|----|------|------|
| D1 | 实现 `card.tscn` + `card_ui.gd` (6种卡牌渲染) | `card.tscn`, `card_ui.gd` |
| D2 | 实现卡牌主题 (6套颜色+阴影) + 悬停动画 | 6 个 `card_theme/*.tres` |
| D3 | 迁移童年+少年事件数据 + 实现 `event_db.gd` 基础功能 | `events_childhood.gd`, `events_youth.gd`, `event_db.gd` |
| D4 | 实现游戏主画面布局 (顶栏+3区域+底部) + `render_board()` | `game_screen.tscn/.gd`, `top_bar.tscn/.gd` |
| D5 | 实现 `choice_modal.tscn/.gd` + `execute_choice()` 全流程 | `choice_modal.tscn/.gd` |

### 第 3 周: 子系统 + 链条 + 动画

| 天 | 任务 | 产出 |
|----|------|------|
| D1 | 实现梦想系统 (`dreams.gd`) + 梦想弹窗 | `dreams.gd`, `dream_modal.tscn/.gd` |
| D2 | 实现羁绊系统 (`bonds.gd`) + 羁绊被动效果+事件生成 | `bonds.gd` |
| D3 | 实现链条系统 (`event_chains.gd`) + 回忆系统 | `event_chains.gd`, `chain_rules.gd` |
| D4 | 实现拖拽系统 + 丢弃区交互 | `drag_drop.gd` |
| D5 | 实现所有动画 (发牌/丢弃/震屏/粒子/通知) | 各效果脚本 |

### 第 4 周: 内容填充 + 结局 + 打磨

| 天 | 任务 | 产出 |
|----|------|------|
| D1 | 迁移全部事件数据 (青年~老年+所有链条) | 12 个事件数据文件 |
| D2 | 实现结局系统 (走马灯+统计+标签+雷达图+总结) | `review.gd`, `review_screen.tscn/.gd`, `radar_chart.gd` |
| D3 | 实现属性面板+日记面板 (滑入动画) | `attributes_panel.tscn`, `diary_panel.tscn` |
| D4 | 年龄段背景渐变切换 + 全局样式打磨 | shader 文件 + 主题调整 |
| D5 | 完整流程联调 (出生→80岁→结局) + Bug 修复 | 可运行的完整游戏 |

### 第 5 周: 测试 + 优化

| 天 | 任务 |
|----|------|
| D1 | 验证事件链条 (理科线/文科线/打工线各跑一遍) |
| D2 | 验证感情链+家庭链+健康链 |
| D3 | 验证回忆系统 (60岁后) + 结局标签正确性 |
| D4 | 性能优化 + 内存清理 + 字体加载优化 |
| D5 | 最终打磨 + 导出测试 (Windows/Web) |

---

## 十五、关键技术难点与方案

### 15.1 渐变背景

**难点**: Godot 的 `ColorRect` 不支持原生渐变。

**方案**: 自定义 Shader。一个通用的双色对角渐变 shader 覆盖所有场景。年龄段切换时用 Tween 插值 shader uniform。

### 15.2 毛玻璃效果 (顶栏)

**难点**: CSS `backdrop-filter: blur(10px)` 在 Godot 中无直接等价。

**方案**: 用 `BackBufferCopy` + 模糊 Shader，或简化为半透明白色 `StyleBoxFlat`（视觉接近度 90%，实现成本低 10 倍）。推荐简化方案。

### 15.3 中文字体渲染

**难点**: Godot 4 默认字体不含中文字形。

**方案**: 打包思源黑体 `.ttf`。在 Theme 中设为 default_font。注意字体文件较大 (~10MB)，可用 fonttools 裁剪只保留常用中文字符。

### 15.4 Emoji 渲染

**难点**: Godot 对 Emoji 的支持依赖系统字体，跨平台表现不一致。

**方案**:
- **方案 A (推荐)**: 直接使用 Unicode Emoji 字符，设置 fallback 字体链（系统 Emoji 字体）。Windows/Mac/Linux 表现各异但可接受。
- **方案 B**: 将所有 Emoji 替换为 `TextureRect` 小图标（工作量大但跨平台一致）。
- **方案 C**: 使用 Noto Color Emoji 字体作为 fallback。

### 15.5 HFlowContainer 自动换行

**难点**: 卡牌需要自动换行排列（类似 CSS `flex-wrap`）。

**方案**: Godot 4 内置 `FlowContainer` / `HFlowContainer` 直接支持。

### 15.6 动态文本 (Callable in Dictionary)

**难点**: JS 的匿名函数 `(state) => ...` 在 GDScript Dictionary 中存为 Callable。

**方案**: GDScript 的 lambda 可以直接存入 Dictionary:
```gdscript
{"name": func(s): return "A" if s.flags.get("x") else "B"}
```
读取时统一判断类型:
```gdscript
var text = data.name.call(GameState) if data.name is Callable else data.name
```

### 15.7 大量事件数据的维护

**难点**: 115+ 事件手动翻译易出错。

**方案**: 写一个 Node 工具脚本（`@tool`），从 JSON 文件导入事件数据。开发期用 JSON 编辑事件，运行时自动转为 Dictionary。或者直接从 JS 文件用正则转换。

---

## 十六、JS → GDScript 常用转换速查

| JS | GDScript |
|----|----------|
| `const x = 5` | `var x: int = 5` 或 `const X = 5` |
| `let arr = []` | `var arr: Array = []` |
| `obj.key` | `dict.key` 或 `dict["key"]` 或 `dict.get("key", default)` |
| `arr.filter(fn)` | `arr.filter(func(x): return ...)` |
| `arr.map(fn)` | `arr.map(func(x): return ...)` |
| `arr.forEach(fn)` | `for x in arr: ...` |
| `arr.some(fn)` | `arr.any(func(x): return ...)` |
| `arr.find(fn)` | 手写 `for x in arr: if fn(x): return x` |
| `arr.includes(x)` | `x in arr` |
| `Object.entries(obj)` | `dict.keys()` / `dict.values()` / `for k in dict:` |
| `Math.random()` | `randf()` |
| `Math.floor(Math.random() * n)` | `randi() % n` 或 `randi_range(0, n-1)` |
| `Math.max(a, b)` | `max(a, b)` 或 `maxi(a, b)` |
| `Math.min(a, b)` | `min(a, b)` |
| `Utils.clamp(v, lo, hi)` | `clampi(v, lo, hi)` 或 `clampf(v, lo, hi)` |
| `new Set()` | `Dictionary` (用 key 存在性判断) |
| `set.has(x)` | `x in dict` |
| `set.add(x)` | `dict[x] = true` |
| `setTimeout(fn, ms)` | `await get_tree().create_timer(ms/1000.0).timeout; fn()` 或 Tween |
| `document.getElementById(x)` | `get_node("path")` 或 `%UniqueNode` |
| `el.classList.add("hidden")` | `node.visible = false` |
| `el.classList.remove("hidden")` | `node.visible = true` |
| `el.innerHTML = ""` | `for c in node.get_children(): c.queue_free()` |
| `el.addEventListener("click", fn)` | `button.pressed.connect(fn)` |
| `JSON.stringify(obj)` | `JSON.stringify(dict)` |
| `console.log(x)` | `print(x)` |
