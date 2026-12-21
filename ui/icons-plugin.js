import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const iconsEntry = fileURLToPath(new URL('./src/icons.js', import.meta.url)).replaceAll('\\', '/');
const tablerEntry = new URL(import.meta.resolve('@tabler/icons-vue/dist/esm/tabler-icons-vue.mjs'));
const tablerIconsDirectory = fileURLToPath(new URL('./icons/', tablerEntry)).replaceAll('\\', '/');
const componentsModule = 'virtual:aurora-icon-components';
const resolvedComponentsModule = `\0${componentsModule}`;

// 库与文档构建共用：公开入口生成异步组件，所有实现汇入一个可裁剪的动态分块。
// 文档开发服务保留单图标源码请求，避免首次预览加载整套 Tabler 模块。
export function asyncIcons() {
  let useSharedComponents = true;
  let iconDefinitions;

  function getIconDefinitions(context) {
    context.addWatchFile(fileURLToPath(tablerEntry));
    if (iconDefinitions) return iconDefinitions;

    const exports = readFileSync(tablerEntry, 'utf8')
      .matchAll(/export\s*\{([^}]+)\}\s*from\s*['"](\.\/icons\/[^'"]+)['"]/g);
    iconDefinitions = Array.from(exports, ([, names, path]) => ({
      name: path.slice(path.lastIndexOf('/') + 1, -4),
      filename: fileURLToPath(new URL(path, tablerEntry)).replaceAll('\\', '/'),
      names,
    }));
    if (iconDefinitions.length === 0) {
      context.error('无法读取 Tabler 图标导出，请核对上游入口格式。');
    }
    return iconDefinitions;
  }

  return {
    name: 'aurora-async-icons',
    enforce: 'pre',
    configResolved(config) {
      useSharedComponents = config.command === 'build';
    },
    buildStart() {
      iconDefinitions = undefined;
    },
    resolveId(id) {
      if (id === componentsModule) return resolvedComponentsModule;
      return null;
    },
    load(id) {
      if (id === resolvedComponentsModule) {
        return getIconDefinitions(this)
          .map(({ name, filename }) => `export { default as ${name} } from ${JSON.stringify(filename)};`)
          .join('\n');
      }
      if (id !== iconsEntry) return null;
      return [
        'import { defineAsyncComponent } from "vue";',
        ...getIconDefinitions(this).map(({ name, names, filename }) => {
          const target = useSharedComponents ? componentsModule : filename;
          const exportName = useSharedComponents ? name : 'default';
          // 保留静态属性读取，让消费方能追踪各异步组件实际使用的导出。
          return `const ${name} = /*#__PURE__*/ defineAsyncComponent({ loader: () => import(${JSON.stringify(target)}).then(module => module.${exportName}), delay: 0, suspensible: false });\nexport { ${names.replaceAll('default', name)} };`;
        }),
      ].join('\n');
    },
    transform(code, id) {
      if (!id.startsWith(tablerIconsDirectory) || !/\/Icon[\w$]+\.mjs$/.test(id)) return null;

      // 上游工厂只创建组件定义；在库内补充纯调用标记，不改写依赖文件。
      const componentDeclaration = /(\b(?:const|let|var)\s+Icon[\w$]+\s*=\s*)(createVueComponent\s*\()/g;
      const declarations = Array.from(code.matchAll(componentDeclaration));
      if (declarations.length !== 1) {
        this.error(`Tabler 图标定义格式不受支持：${id}`);
      }
      return {
        code: code.replace(componentDeclaration, '$1/*#__PURE__*/ $2'),
        map: null,
      };
    },
  };
}
