# 统一外观与动效实现

Aurora Plus 全库使用统一外观，没有材质属性、档位、切换 API 或偏好存储。亮暗主题仍由 `setAuroraTheme` 管理，语义颜色沿用宿主覆盖值。Button 仅提供默认大小，普通按钮高 32px、menu 类型高 26px；Switch 三档轨道为 30×18、36×20、42×24px，滑块为 14/16/20px；Slider 为 14/16/18px。输入类控件采用下述独立尺寸配方。它们是 Web 布局对原生设计基线的几何适配。

## 文件与依赖

| 文件 | 职责与调用关系 |
| --- | --- |
| `ui/src/theme/_tokens.scss` | 全局语义色；页面画布 `--au-color-background-page` 浅色为 RGB 241/243/247、深色为纯黑，与原生 HyperUI 的 pageBackground 对齐；次级、内容和浮层表面保留各自职责 |
| `ui/src/theme/_config.scss` | 文字表面的 `$surface-opacity=98%` 与 `surface-background()` 配方，供主题令牌、语义按钮及反色表面复用；贴边/吸顶业务栏另用 `$edge-glass-opacity=40%` 与 `edge-glass-background()` |
| `ui/src/theme/_surface-tokens.scss`、`_surfaces.scss`、`_glass.scss` | 分别维护表面颜色令牌、通用样式/能力回退与主题阴影；不重复定义底色 |
| `ui/src/utils/glass/surface.js` | 公开 `createAuroraGlassSurface`，仅为框架外浮层设置固定磨砂、可选阴影和 CSS 按压类；内置组件不调用此适配器 |
| `ui/src/utils/use-tab-indicator.js` | Tabs 选中层的布局坐标测量与定位 |
| `ui/src/theme/mixins/_field-sizing.scss` | Input、Select、范围及颜色选择器共用的尺寸与触屏适配；FormItem 复用标签高度 |
| `ui/src/components/switch/use-switch-motion.js` | 开关拖动位置、指针取消及受控状态恢复；普通切换交给组件 CSS |
| `ui/src/components/slider/AuSlider.vue` | 填充与实体滑块直接读取同一比例；指针、键盘和值提交统一由组件处理 |
| `ui/src/utils/button-group-context.js` | ButtonGroup/FloatingToolbar 注入统一的尺寸、方向和配色，操作项与 Divider 通过 Vue 上下文读取 |
| `ui/src/theme/mixins/_control-group.scss` | 胶囊边框、留白、操作项和图标尺寸的单一配方，由按钮组、工具条和操作项各自样式引用 |
| `ui/src/theme/mixins/_window-chrome.scss` | WindowTitleBar/MenuBar 共用的贴边玻璃表面与菜单操作项布局 |
| `ui/src/theme/mixins/_edge-glass.scss` | `AuEdgeBar`、`AuBottomTabBar` 共用的贴边浅玻璃层，只复用主题层覆盖率、磨砂和分隔线令牌 |
| `ui/src/components/menu/AuMenu.scss`、`AuMenuItem.scss` | rail 栏体与入口几何，选中态使用公共 `interaction.selected`，主色用于图标与名称。[使用示例](../vitepress/components/menu.md#图标侧边栏) |
| `ui/src/utils/use-submenu-hover.js`、`ui/src/theme/mixins/_submenu.scss` | MenuBar 与 ContextMenu 共用的悬停意图、关闭缓冲与透明鼠标通道 |

## 独立图标按钮几何

`AuButton` 不提供 `size` 属性。仅含图标或显式设置 `circle` 时，宽高固定为 32px；menu 类型为 26px。普通图标按钮沿用控件圆角，circle 使用圆形，menu 保留紧凑圆角。尺寸与最小尺寸由 `AuButton.scss` 的同一 Sass 配方设置，并关闭 Flex 伸缩，避免同行输入框压缩按钮或纵向布局拉伸按钮。文字按钮继续按内容确定宽度。

Tooltip 触发区域使用 `min-width: min-content`，通过内容自身的最小宽度约束包装层，不依赖具体按钮类型或尺寸。同行输入框允许收缩，固定尺寸按钮及其提示触发区域保留操作宽度。

## 级联菜单悬停

MenuBar 和 ContextMenu 共用 `useSubmenuHover`，各面板通过回调提供当前子菜单元素，不直接操作另一组件的内部状态。离开父项或面板后延迟 240ms 关闭，重新进入父项或子菜单时取消待处理动作；朝子菜单近侧边缘与上下角组成的三角区域移动时，相邻项切换最多延迟 320ms。方向判断使用最近 300ms 内的鼠标位置，子菜单上下边缘各保留 8px 容错；反向移动或移出通道立即切换，停留超过延迟仍执行新项，避免菜单粘滞。键盘聚焦立即切换，不等待悬停定时器。

透明通道由 `_submenu.scss` 的 `hover-bridge($gap)` 生成，分别衔接 MenuBar 的 3px 与 ContextMenu 的 6px 间距，并增加 1px 重叠以避免缩放断缝；视口宽度不超过 480px 时沿用内联子菜单，不生成横向通道。面板卸载时清除定时器；ContextMenu 通过 v-model 隐藏或主动关闭时同时清空悬停状态，展开或收起内联子菜单后重新执行视口避让。

Dropdown 的 `items` 只渲染单层命令，不处理 `children`；`menu` 插槽替换默认菜单内容，插槽内交互由使用方组织。

## 输入类控件几何

Input、Select、DateRangePicker 和 ColorPicker 的 small/default/large 高度分别为 28/32/40px，文字为 13/14/16px；TreeSelect、DatePicker、TimePicker 和 DateTimePicker 通过内部 Input 复用同一配方。高度和 min-height 一并设置，避免纵向 flex 布局压缩输入区域；宽度继续允许收缩。FormItem 的同行标签及状态图标按同档高度对齐，顶部标签不占用控件高度。

视口宽度不超过 640px，或主指针为粗指针且不支持悬停时，三档高度分别为 36/44/48px，输入文字统一为 16px；Select 选项使用同档最小行高。清除、密码切换与可替换后缀的区域为 32px，有内容时清除按钮直接可见；图标保留原有大小。ColorPicker 保持等宽高圆形。Input 多行模式覆盖单行高度，继续使用 rows、最小内容高度和原生 resize。

尺寸由编译期 Sass 配方维护，不添加组件级 CSS 变量，不改变共享玻璃表面、受控值、禁用或只读规则。树的虚拟行高继续由 itemHeight 控制，不使用 CSS 单独改变行高，以免滚动偏移与渲染尺寸失配。

## 控制组几何

ButtonGroup 与 FloatingToolbar 使用 Hyper TabBar 的胶囊轮廓和同心内缩规则，Web 保留紧凑操作尺寸。图标项 small/default/large 为 24/28/40px，图标为 14/16/20px；悬浮容器 3px 留白加 1px 边框形成 4px 内缩，总高度为 32/36/48px。Connected 维持 2px 留白加 1px 边框，选中项使用柔和底面，无独立硬描边和外阴影。

FloatingToolbar 自身提供 `button-group-context.js` 上下文，插槽内直接使用 AuButtonGroupItem；Tooltip 和 Popover 包装不会中断注入，动态 size 更新会触发重新定位。Divider 在该上下文内使用 12/14/20px 高度和左右各 2px 外距，普通 Divider 不变。组内操作项间隔 2px，内容分组只负责排列，不再叠加容器背景。

动作项沿用点击提交、禁用、加载与自定义语义色；selected 由宿主控制，支持独立操作项的选中状态。按压复用现有 85/180ms 整面反馈，深浅主题与反色组沿用既有语义。Flutter 参考的 TabBar 是 56px 导航结构，不能据此宣称紧凑 Web 操作组与其逐帧或像素一致。

## MenuBar

菜单栏高 30px，顶部按钮高 26px，菜单项最小高度为 28px。顶部按钮和各级菜单项统一使用 5px 圆角，悬停、活动、按压和键盘聚焦共用状态样式。根菜单的展开状态由 `openIndex` 管理，展开时应用活动态。下拉面板与各级子菜单面板使用公共菜单材质和 10px 外圆角，根面板与栏体间隔 4px。

面板按需渲染快捷键与勾选列，组件管理菜单键盘操作及点击外部关闭。窗口拖拽、标题栏双击及窗口事件由对应组件处理。

## Drawer 标题、工具区与留白

`AuDrawer` 依次排列标题栏、可选工具区、正文和可选底部。标题内容使用可收缩的独立容器，`header-actions` 在标题后、关闭按钮前按 8px 间距横排，保留操作宽度；标题自然换行，不通过省略号隐藏。工具区不伸缩且不加内边距，正文独立占用剩余高度并滚动，标题、工具区与底部保持固定。

`padding="default"` 的标题栏最小高 52px，内边距为 10px 16px；正文为 16px；底部为 12px 16px 14px。`compact` 的标题栏最小高 48px，标题、正文和底部均为 8px 10px；`none` 仅把正文内边距清零，标题与底部保持 default。三档工具区均不添加内边距，允许 `AuTabs fill` 直接填满抽屉宽度。各方向、全宽模式、视口留白、透明交互层、关闭与焦点机制保持各自职责，不能用内容留白改变它们。

移动端类型在标题上方保留 22px 手势区，居中显示 36×4px 横条，沿用次级文字语义色。面板跟随向下拖动，松手未达到关闭条件时复位。横条区域独立接收拖动，标题操作和正文滚动使用原交互。

## 表面绘制

WindowTitleBar 和 MenuBar 的整栏使用公共固定磨砂，底色直接引用公共表面令牌，不单独维护透明度；分界线使用前景色的 6%。浅色呈清亮白色磨砂，深色采用石墨底，避免系统 Acrylic 的灰底主导长条外观。整栏不加高光与浮动阴影。`AuEdgeBar` 与 `AuBottomTabBar` 属于另一类贴边/吸顶业务栏：使用 40% 浅玻璃底色、8px 磨砂、saturate=160% 和半透明细分隔线，下方滚动正文清晰透出，不套用窗口栏的 98% 底色；覆盖率、磨砂与分隔线只由主题层令牌提供。标题栏默认高 32px，自绘窗口控件完整命中宽 40px、高度填满栏体，默认透明，悬停与按压使用铺满命中区的矩形反馈，不使用胶囊、内缩底面或按压缩放；键盘焦点保留内描边。标题栏在浏览器与 Electron 中均可渲染自绘外观和受控交互，仅在 Electron 中自动检测 Window Controls Overlay，启用后隐藏自绘控件并通过覆盖区环境变量预留位置及高度；独立的 `aurora-plus/electron` 主进程入口管理原生控件、主题与关闭意图，普通组件入口不引入 Electron。

背景磨砂仅用于浮层和贴边栏，使用公共 `--au-surface-blur=8px`、`--au-surface-saturation=100%`；Dialog/Drawer 的浅/深 blur 为 16/8px，saturation=1.5。普通按钮、输入框、选择器控制区、按钮组和实体滑块不启用背景滤镜。表面直接通过公共 CSS 声明，不生成 Canvas 位移图、PNG data URL、SVG 滤镜或附加高光节点。

Button、ButtonGroupItem 和菜单操作项通过 CSS `:active` 缩放到 0.975，释放恢复到 1；按压/恢复的默认时长为 85/180ms，曲线复用全局 `(0.23,1,0.32,1)`，不改变透明度或逐帧重绘阴影。窗口控件只切换背景与文字颜色，不执行缩放。颜色与阴影使用全局语义变量，主题变化由 CSS 继承即时生效。

Card、CollapseItem 和 MenuList 使用正文表面。MenuListItem 不使用悬停或按压底色、按压缩放及行过渡；普通和语义色条目共用该规则，显式 `selected` 状态仍显示对应选中底色，点击、链接、禁用和键盘操作保持原语义。CollapseItem 的外轮廓为直角。`mixins/_surfaces.scss` 的 content 配方关闭标准与 WebKit 背景滤镜，避免长页面中大面积、嵌套表面随滚动重复合成。模态全屏交互层保持透明，图片预览保留独立底幕。

颜色遵守原语义。全部文字表面统一使用 98% 覆盖率（贴边/吸顶业务栏的浅玻璃层使用独立的 40% 口径），浅色取白色、深色取主题石墨色；普通与 elevated 表面指向同一底色，subtle 只改变面色。MenuBar、Dropdown、ContextMenu、Popover、Tooltip、Select、日期/时间/树选择面板、Dialog、Drawer、Message/MessageBox、按钮组和工具条均沿公共令牌或同一 Sass 配方取色；Avatar 和 Tag 的语义浅底合成在公共底面上，Switch 关闭轨道和局部 Loading 也不再单独稀释底面。选中、悬停、禁用、进度/滑块和颜色预览继续使用各自的状态与数据色；透明内容容器、模态交互层和图片预览底幕保留既有职责。Button 不使用品牌投影或附加轮廓。禁用按钮无阴影和按压。表格、树和正文滚动容器不增加着色背景；固定列保留不透明的内容底色，避免横向滚动时后方文字透出并重叠。

## 动效和提交

- Button 加载期间禁用点击并设置 `aria-busy`。有限的 `progress` 值限制在 0–100。按钮沿用本来的轮廓、底色和文字，已完成区域在底色上叠加从左向右加深的渐变。进度未知时使用静态底色反馈。
- Tabs 的默认和简约类型按当前标签的实际尺寸与位置直接定位选中层。`connected` 复用连体按钮组的表面、选中和按压反馈，按共同的标签模型处理切换。
- Switch 使用不透明白色实体滑块和公共轻阴影，默认 200ms CSS 位置/轨道色过渡；拖动期间关闭过渡，直接跟随指针。不计算速度样本、形变或材质弹簧，窗口 blur 监听只在持有指针期间存在。
- Switch 指针横移立即更新临时目标，RTL 反转方向；松手以 0.5 吸附，最多提交一次。取消、纵向接管、窗口失焦和失去可用性均恢复宿主值。宿主拒绝更新时，下一次 Vue 更新后回到绑定值，不保留另一份业务状态。
- Slider 的拖动、键盘和外部值均直接定位，填充与实体滑块共用实际比例，不创建展示值弹簧或动画循环。原有 input/change 触发时机和键盘 range 保留，滑块不缩放。
- 普通 CSS 状态默认 200ms、按压 85ms、释放 180ms、浮层进入/退出 250ms。Drawer 可通过 `animated=false` 关闭开合 CSS 过渡并直接显示或隐藏；Vue 进退生命周期仍执行。Dialog/Drawer 的点击外部关闭、滚动锁和透明全屏交互层保持原机制。
- ImagePreview 使用独立灰色磨砂底幕隔离正文，blur=20px、saturate=75%；浅色画布承接透明图片，图片本身不做模糊。无 backdrop-filter 能力时底幕不透明。底幕仍服从现有 topOffset 和视口边界，缩放、拖动、关闭、滚动锁与退出生命周期不变。

## 生命周期、性能与平台边界

内置组件不挂载玻璃指令或创建表面适配器，不为表面注册 ResizeObserver、IntersectionObserver、MutationObserver、指针事件或动画帧。主题通过 CSS 变量继承。Tabs 布局测量、浮层定位和虚拟滚动由各自模块管理。

框架外表面适配器只设置固定背景滤镜、可选按钮阴影及现有 `au-motion-control` 类，不读取布局或监听事件，不插入子节点。`update()` 更新配置时重新应用静态样式，`destroy()` 只恢复仍由自身持有的样式和类；既有定位及宿主内容保持原样。

背景模糊不能作为文字隔离的前提：宿主软件渲染、嵌套背景滤镜的取样边界都可能限制实际模糊。98% 底色在滤镜未绘制时仍隔开后方正文；不为视觉效果切换宿主硬件加速策略。各浏览器使用同一套原生模糊表面；无 backdrop-filter 时由 `_surfaces.scss` 统一回退到实色可读背景。减少动态效果时展示位置直接定位、缩放为 1，材质即时变化。

外部 DOM 集成：`createAuroraGlassSurface(element, { role: 'navigation' })` 返回 `{ update(options), destroy() }`。调用方负责在元素移除前调用 `destroy()`；组件库不扫描或修改宿主编辑器内部节点。
