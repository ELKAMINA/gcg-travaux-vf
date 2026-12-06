import type { StorybookConfig } from '@storybook/react-vite'
import remarkGfm from 'remark-gfm'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      // remark-gfm : tableaux Markdown dans les pages de documentation .mdx
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  // Photos d'exemple dans Storybook tant que les dossiers de réalisations sont vides
  viteFinal: (config) => ({
    ...config,
    define: { ...config.define, 'import.meta.env.VITE_PHOTOS_EXEMPLE': JSON.stringify('true') },
  }),
}
export default config
