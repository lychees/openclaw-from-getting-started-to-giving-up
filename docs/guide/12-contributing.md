# 第十二章：贡献指南

## 如何参与

感谢你对 OpenClaw 的兴趣！无论你是什么背景，都可以为项目做出贡献。

### 贡献方式

| 方式 | 说明 | 适合人群 |
|------|------|----------|
| 代码贡献 | 提交 Bug 修复、新功能 | 开发者 |
| 文档贡献 | 改进文档、翻译 | 写作者 |
| 插件开发 | 开发新技能插件 | 开发者 |
| 社区支持 | 回答问题、分享经验 | 所有人 |
| 测试反馈 | 测试新功能、报告 Bug | 所有人 |
| 设计贡献 | UI/UX 设计、图标 | 设计师 |

## 代码贡献

### 开发环境搭建

```bash
# 1. Fork 并克隆仓库
git clone https://github.com/YOUR_USERNAME/openclaw.git
cd openclaw

# 2. 安装依赖
npm install

# 3. 创建配置文件
cp config.example.yaml config.yaml

# 4. 启动开发服务器
npm run dev
```

### 代码规范

#### TypeScript 规范

```typescript
// ✅ 推荐
interface User {
  id: string
  name: string
  email: string
}

function getUserById(id: string): Promise<User> {
  return db.users.findById(id)
}

// ❌ 不推荐
function getUser(id) {
  return db.users.findById(id)
}
```

#### 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型说明：**

| 类型 | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `docs` | 文档更新 |
| `style` | 代码格式（不影响功能） |
| `refactor` | 代码重构 |
| `test` | 测试相关 |
| `chore` | 构建/工具相关 |

**示例：**

```
feat(email): add attachment support

- Support multiple file types
- Max file size: 25MB
- Auto virus scan

Closes #123
```

### 提交 PR 流程

```bash
# 1. 同步上游仓库
git remote add upstream https://github.com/openclaw/openclaw.git
git fetch upstream
git rebase upstream/main

# 2. 创建功能分支
git checkout -b feat/my-feature

# 3. 开发并提交
git add .
git commit -m "feat: add my feature"

# 4. 推送到你的 Fork
git push origin feat/my-feature

# 5. 在 GitHub 创建 PR
```

### PR 检查清单

- [ ] 代码符合项目规范
- [ ] 添加/更新测试
- [ ] 更新相关文档
- [ ] 通过 CI 检查
- [ ] 描述清晰的 PR 说明

## 文档贡献

### 文档结构

```
docs/
├── guide/           # 用户指南
├── reference/       # 参考文档
├── api/            # API 文档
└── .vuepress/      # VuePress 配置
```

### 文档规范

#### Markdown 格式

```markdown
# 一级标题

## 二级标题

正文段落，使用简洁明了的语言。

### 三级标题

- 列表项 1
- 列表项 2
  - 嵌套项

| 表格 | 说明 |
|------|------|
| 值 1 | 说明 1 |
| 值 2 | 说明 2 |

\`\`\`typescript
// 代码示例
const greeting = 'Hello World'
\`\`\`
```

### 翻译贡献

1. Fork 文档仓库
2. 在 `docs/` 下创建语言目录（如 `docs/zh/`）
3. 翻译文档内容
4. 提交 PR

## 插件开发贡献

### 插件开发流程

1. **规划插件**
   - 确定功能范围
   - 设计用户接口
   - 选择依赖库

2. **开发插件**
   ```bash
   npx create-openclaw-plugin my-plugin
   cd my-plugin
   npm install
   ```

3. **测试插件**
   ```bash
   npm test
   npm run test:e2e
   ```

4. **发布插件**
   ```bash
   npm run build
   npm publish
   ```

### 插件规范

```typescript
// 插件必须导出默认对象
export default definePlugin({
  name: 'my-plugin',        // 唯一名称
  version: '1.0.0',         // 语义化版本
  description: '插件描述',   // 简短描述
  author: 'Your Name',      // 作者
  
  // 配置定义
  config: {
    schema: {
      // 配置项定义
    }
  },
  
  // 动作定义
  actions: {
    // 动作实现
  }
})
```

## 社区支持

### 回答问题

在 Discord #help 频道或 GitHub Discussions 帮助其他用户：

- 友善、耐心地回答问题
- 提供具体的解决方案
- 引导用户查阅文档

### 分享经验

- 在 #showcase 频道分享你的使用案例
- 撰写博客文章介绍 OpenClaw
- 制作视频教程

### 报告 Bug

```markdown
## Bug 描述
清晰描述 Bug 的表现

## 复现步骤
1. 步骤 1
2. 步骤 2
3. 步骤 3

## 预期行为
描述应该发生什么

## 实际行为
描述实际发生了什么

## 环境信息
- OS: macOS 14.0
- Node.js: 20.0.0
- OpenClaw: 1.0.0

## 附加信息
截图、日志等
```

## 代码审查

### 审查原则

- **建设性** - 提出改进建议而非批评
- **具体性** - 指出具体问题和解决方案
- **尊重性** - 尊重贡献者的时间和努力

### 审查检查清单

- [ ] 代码逻辑正确
- [ ] 边界条件处理
- [ ] 错误处理完善
- [ ] 性能考虑
- [ ] 安全考虑
- [ ] 测试覆盖
- [ ] 文档更新

## 贡献者权益

### 认可方式

- **GitHub Contributors** - 显示在仓库页面
- **Discord 角色** - 特殊贡献者标识
- **Release Notes** - 新版本致谢
- **年度贡献者** - 特别表彰

### 贡献等级

| 等级 | 要求 | 权益 |
|------|------|------|
| 🥉 Contributor | 1+ PR 被合并 | 贡献者徽章 |
| 🥈 Active Contributor | 5+ PR 被合并 | 核心频道访问 |
| 🏆 Core Contributor | 20+ PR 被合并 | 代码审查权限 |
| ⭐ Maintainer | 持续贡献 | 仓库管理权限 |

## 行为准则

### 我们的承诺

为了营造一个开放和友好的环境，我们作为贡献者和维护者承诺：

- 尊重不同的观点和经验
- 接受建设性的批评
- 关注对社区最有利的事情
- 对其他社区成员表示同理心

### 不可接受的行为

- 使用歧视性语言或图像
- 人身攻击或侮辱性评论
- 骚扰或跟踪
- 发布他人私人信息
- 其他不道德或不专业的行为

## 获取帮助

如果你在贡献过程中遇到问题：

1. 查看 [开发文档](https://docs.openclaw.ai/dev)
2. 在 Discord #development 频道提问
3. 发送邮件至 dev@openclaw.ai

## 相关资源

- [开发指南](https://docs.openclaw.ai/dev/guide)
- [API 文档](https://docs.openclaw.dev/api)
- [架构设计](https://docs.openclaw.dev/architecture)
- [代码规范](https://github.com/openclaw/openclaw/blob/main/CODE_STYLE.md)

---

感谢你的贡献！🎉
