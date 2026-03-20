import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  
  bundler: viteBundler({
    viteOptions: {},
    vuePluginOptions: {},
  }),

  /**
   * Ref：https://v1.vuepress.vuejs.org/config/#title
   */
  title: 'OpenClaw 完全指南',
  /**
   * Ref：https://v1.vuepress.vuejs.org/config/#description
   */
  description: '从入门到放弃 - 个人 AI 助手的历史、架构与实战',

  /**
   * Extra tags to be injected to the page HTML `<head>`
   *
   * ref：https://v1.vuepress.vuejs.org/config/#head
   */
  head: [
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }]
  ],

  /**
   * Theme configuration, here is the default theme configuration for VuePress.
   *
   * ref：https://v1.vuepress.vuejs.org/theme/default-theme-config.html
   */
  theme: defaultTheme({
    repo: '',
    editLink: false,
    docsDir: '',
    editLinkText: '',
    lastUpdated: false,
    navbar: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: '参考', link: '/reference/' },
      { text: 'GitHub', link: 'https://github.com/openclaw/openclaw' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '基础介绍',
          collapsible: true,
          children: [
            '/guide/01-overview.md',
            '/guide/02-history.md',
          ],
        },
        {
          text: '技术架构',
          collapsible: true,
          children: [
            '/guide/03-architecture.md',
            '/guide/04-core-modules.md',
          ],
        },
        {
          text: '安装与配置',
          collapsible: true,
          children: [
            '/guide/05-installation.md',
            '/guide/06-configuration.md',
          ],
        },
        {
          text: '实战应用',
          collapsible: true,
          children: [
            '/guide/07-basic-usage.md',
            '/guide/08-advanced-tips.md',
          ],
        },
        {
          text: '扩展开发',
          collapsible: true,
          children: [
            '/guide/09-skill-development.md',
            '/guide/10-customization.md',
          ],
        },
        {
          text: '社区与贡献',
          collapsible: true,
          children: [
            '/guide/11-community.md',
            '/guide/12-contributing.md',
          ],
        },
      ],
      '/reference/': [
        {
          text: '参考文档',
          children: [
            '/reference/api.md',
            '/reference/faq.md',
            '/reference/troubleshooting.md',
          ],
        },
      ],
    },
  }),

  editLink: true,
    editLinkText: '在 GitHub 上编辑此页',
    
    lastUpdated: true,
    lastUpdatedText: '上次更新',
    
    contributors: true,
    contributorsText: '贡献者',

    docsRepo: 'https://github.com/lychees/openclaw-from-getting-started-to-giving-up',
    docsBranch: 'main',
    docsDir: 'docs',
  /**
   * Apply plugins，ref：https://v1.vuepress.vuejs.org/zh/plugin/
   */
  plugins: [
    '@vuepress/plugin-back-to-top',
    '@vuepress/plugin-medium-zoom',
  ]
})
