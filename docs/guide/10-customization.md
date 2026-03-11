# 第十章：系统定制

## 主题定制

### 自定义主题颜色

```typescript
// .vuepress/styles/index.scss
:root {
  // 品牌色
  --c-brand: #2D5A7B;
  --c-brand-light: #4A90A4;
  --c-brand-dark: #1A3A4A;
  
  // 文字颜色
  --c-text: #1A3A4A;
  --c-text-light: #6B8A9A;
  --c-text-lighter: #B8D0DC;
  
  // 背景颜色
  --c-bg: #FFFFFF;
  --c-bg-light: #F5FAFC;
  --c-bg-lighter: #E8F4F8;
}
```

### 自定义布局

```vue
<!-- .vuepress/components/CustomHome.vue -->
<template>
  <div class="custom-home">
    <div class="hero">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </div>
    <div class="features">
      <div v-for="feature in features" :key="feature.title" class="feature">
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const title = 'OpenClaw'
const description = '真正能做事的 AI 助手'
const features = [
  { title: '本地运行', description: '数据保留在本地，隐私有保障' },
  { title: '多平台支持', description: '支持 Telegram、Discord、Slack 等' },
  { title: '插件扩展', description: '无限扩展功能边界' }
]
</script>
```

## 导航定制

### 自定义导航栏

```javascript
// .vuepress/config.js
navbar: [
  { text: '首页', link: '/' },
  {
    text: '指南',
    children: [
      { text: '基础介绍', link: '/guide/01-overview.md' },
      { text: '技术架构', link: '/guide/03-architecture.md' },
      { text: '安装配置', link: '/guide/05-installation.md' }
    ]
  },
  {
    text: '参考',
    children: [
      { text: 'API 文档', link: '/reference/api.md' },
      { text: '常见问题', link: '/reference/faq.md' }
    ]
  },
  {
    text: '更多',
    children: [
      { text: 'GitHub', link: 'https://github.com/openclaw/openclaw' },
      { text: 'Discord', link: 'https://discord.com/invite/clawd' }
    ]
  }
]
```

### 自定义侧边栏

```javascript
// .vuepress/config.js
sidebar: {
  '/guide/': [
    {
      text: '基础介绍',
      collapsible: true,
      children: [
        '/guide/01-overview.md',
        '/guide/02-history.md'
      ]
    },
    {
      text: '技术架构',
      collapsible: true,
      children: [
        '/guide/03-architecture.md',
        '/guide/04-core-modules.md'
      ]
    }
  ]
}
```

## 插件定制

### 使用官方插件

```javascript
// .vuepress/config.js
import { searchPlugin } from '@vuepress/plugin-search'
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics'

export default {
  plugins: [
    // 搜索插件
    searchPlugin({
      locales: {
        '/': {
          placeholder: '搜索文档'
        }
      }
    }),
    
    // Google Analytics
    googleAnalyticsPlugin({
      id: 'G-XXXXXXXXXX'
    })
  ]
}
```

### 开发自定义插件

```javascript
// .vuepress/plugins/my-plugin.js
export default (options) => ({
  name: 'my-plugin',
  
  // 扩展页面数据
  extendsPageData: (page) => {
    return {
      readingTime: calculateReadingTime(page.content)
    }
  },
  
  // 客户端增强
  clientConfigFile: './clientConfig.js'
})

// clientConfig.js
import { defineClientConfig } from '@vuepress/client'

export default defineClientConfig({
  enhance({ app, router, siteData }) {
    // 注册全局组件
    app.component('ReadingTime', ReadingTime)
  }
})
```

## 多语言支持

### 配置多语言

```javascript
// .vuepress/config.js
export default {
  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'OpenClaw 完全指南',
      description: '从入门到放弃'
    },
    '/en/': {
      lang: 'en-US',
      title: 'OpenClaw Guide',
      description: 'From Getting Started to Giving Up'
    }
  },
  
  theme: defaultTheme({
    locales: {
      '/': {
        selectLanguageName: '简体中文',
        navbar: [
          { text: '首页', link: '/' },
          { text: '指南', link: '/guide/' }
        ]
      },
      '/en/': {
        selectLanguageName: 'English',
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'Guide', link: '/en/guide/' }
        ]
      }
    }
  })
}
```

### 目录结构

```
docs/
├── README.md           # 中文首页
├── guide/              # 中文指南
│   └── README.md
├── en/                 # 英文文档
│   ├── README.md       # 英文首页
│   └── guide/          # 英文指南
│       └── README.md
└── .vuepress/
    └── config.js
```

## 部署配置

### GitHub Pages

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 20
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run docs:build
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: docs/.vuepress/dist
```

### Vercel

```json
// vercel.json
{
  "buildCommand": "npm run docs:build",
  "outputDirectory": "docs/.vuepress/dist",
  "installCommand": "npm install"
}
```

### Netlify

```toml
# netlify.toml
[build]
  command = "npm run docs:build"
  publish = "docs/.vuepress/dist"

[build.environment]
  NODE_VERSION = "20"
```

## SEO 优化

### 配置元数据

```javascript
// .vuepress/config.js
head: [
  ['meta', { name: 'keywords', content: 'OpenClaw, AI, Assistant, Open Source' }],
  ['meta', { name: 'author', content: 'OpenClaw Community' }],
  ['meta', { property: 'og:title', content: 'OpenClaw 完全指南' }],
  ['meta', { property: 'og:description', content: '从入门到放弃' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['link', { rel: 'canonical', href: 'https://openclaw.ai' }]
]
```

### 生成 Sitemap

```javascript
// .vuepress/config.js
import { sitemapPlugin } from 'vuepress-plugin-sitemap2'

export default {
  plugins: [
    sitemapPlugin({
      hostname: 'https://openclaw.ai',
      changefreq: 'weekly'
    })
  ]
}
```

## 性能优化

### 图片优化

```markdown
<!-- 使用相对路径 -->
![架构图](./architecture.png)

<!-- 使用懒加载 -->
<img src="./large-image.png" loading="lazy" alt="大图">
```

### 代码分割

```javascript
// 动态导入组件
const HeavyComponent = defineAsyncComponent(() =>
  import('./HeavyComponent.vue')
)
```

### 预加载关键资源

```javascript
// .vuepress/config.js
head: [
  ['link', { rel: 'preload', href: '/fonts/main.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }]
]
```

---

下一章：[第十一章：社区生态](./11-community.md)
