import type { Plugin } from 'vite';

export default function replaceSourceCode({
  path,
  sourceCode,
}: {
  path: string;
  sourceCode: string;
}): Plugin {
  const pluginName = 'replace-source-code';

  return {
    name: pluginName,

    transform(_code: string, id: string) {
      if (id.endsWith(path) || id.includes(path)) {
        return {
          code: sourceCode,
          map: null,
        };
      }

      return null;
    },
  };
}
