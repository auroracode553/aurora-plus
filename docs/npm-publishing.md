# Aurora Plus npm 发布

发布目录为 `ui/`。包名、版本、入口和发布范围以 `ui/package.json` 为准，依赖使用现有锁文件。

## 手动发布

在 `ui` 目录核对账号、包信息与仓库地址：

```powershell
npm whoami
npm config get registry
npm view aurora-plus name version dist-tags --json
```

使用有发布权限的账号及尚未发布的版本号。需要登录时执行 `npm login`。

```powershell
npm ci
npm run build
npm pack --dry-run
npm publish --dry-run --access public
npm publish --access public
```

已有完整依赖时可跳过 `npm ci`。包入口指向 `dist/`，发布不会自动生成产物；预检清单应包含 UI、图标及 Electron 适配器的 ES Module / CommonJS 文件、CSS、README 和第三方许可证声明。`aurora-plus/electron` 独立保留 Electron 外部依赖，普通组件与文档站不加载该入口。

构建配置位于 `ui/vite.config.js`，主入口、图标入口和 Electron 入口的文件名分别为 `aurora-plus.js/.cjs`、`icons.js/.cjs` 和 `electron.js/.cjs`。`ui/icons-plugin.js` 读取 Tabler 的逐图标导出，为每个实际图标生成一个 `defineAsyncComponent`，同一实现的名称别名共用该组件。加载选项固定为 `delay: 0`、`suspensible: false`，首次渲染触发加载；只导入图标不会主动请求实现。

构建时全部加载器指向同一个虚拟实现模块，并通过静态属性读取对应的具名导出。该模块仅在库构建图中重导出 Tabler 图标，打包后汇入 `chunks/` 下的共享异步实现块，不保留六千多个独立图标实现文件，也不将共享实现设为独立公开构建入口。源码模式开发服务的单图标加载规则见 [文档站维护](../vitepress/README.md#组件库连接)。使用方继续从 `aurora-plus/icons` 具名导入，无需配置图标插件。

Tabler 的组件工厂只创建组件定义，插件在转换其 `Icon*.mjs` 时为该创建调用补充 `/*#__PURE__*/` 标记，不修改依赖源码。插件要求每个图标模块包含一处已知格式的创建声明，格式不匹配立即中止，避免上游变化后静默失去裁剪能力。异步组件定义同样保留纯调用标记；CSS、SCSS 和 Vue 的副作用声明继续保留。不得改成全量注册表、动态名称查找或直接返回完整实现命名空间，以免使全部导出成为实际依赖。

库发布包含全部具名图标与其名称别名，不维护调用方白名单，也不额外提供 `icons`、`iconsList` 目录对象。最终应用可依据实际使用的异步组件及其静态导出访问裁剪实现；命名空间枚举或批量注册会扩大实际依赖范围。共享实现仍需由使用方构建器解析，减少模块文件数不代表未用图标源码完全不参与分析。首次显示图标会加载应用产物保留的共享图标块，后续图标复用该块，不承诺每个图标单独形成网络请求。

升级 Tabler 或构建工具后须复核创建调用格式、共享实现块、纯调用标记、名称别名及三个公开入口的 ES Module / CommonJS 导出。`npm pack --dry-run` 应确认公开入口、入口引用的 `chunks/` 文件、CSS 与第三方声明均在发布清单中。消费侧生产构建至少比较单个图标、多个具名图标、UI 完整安装加少量图标三种真实入口：核对所选图标及 UI 内置图标可正常显示、无关图标实现能被裁剪，并记录实际转换模块数与构建耗时。还需核对首次加载与后续复用、加载失败时的组件行为，以及文档源码开发服务的单图标请求。仅比较库产物大小或文件数不能代替应用生产产物的裁剪与运行核对。

发布后核对版本：

```powershell
npm view aurora-plus name version dist-tags --json
```
