import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
import { uloDark, uloLight } from './src/lib/code-themes';

export const docs = defineDocs({
  dir: 'content/docs',
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: { light: uloLight, dark: uloDark },
    },
  },
});
