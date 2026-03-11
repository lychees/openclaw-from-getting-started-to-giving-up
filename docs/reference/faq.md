# 常见问题

## 基础问题

### Q: OpenClaw 是什么？

**A:** OpenClaw（代号🦞）是一个开源的个人 AI 助手，它的核心理念是"真正能做事的 AI"。与传统的聊天机器人不同，OpenClaw 不仅仅是一个对话工具，而是一个能够真正执行任务的智能助手。

### Q: OpenClaw 是免费的吗？

**A:** 是的，OpenClaw 完全开源免费，基于 MIT 许可证发布。你可以自由使用、修改和分发。

### Q: OpenClaw 和 ChatGPT 有什么区别？

**A:** 
| 特性 | OpenClaw | ChatGPT |
|------|----------|---------|
| 运行位置 | 本地/自托管 | 云端 |
| 数据隐私 | 数据本地存储 | 数据上传云端 |
| 任务执行 | 可执行实际任务 | 仅对话 |
| 定制化 | 高度可定制 | 有限 |
| 插件扩展 | 支持 | 有限 |

### Q: 我的数据安全吗？

**A:** OpenClaw 运行在本地，数据不会上传到云端，你可以完全控制自己的数据。所有敏感信息都可以加密存储。

## 安装问题

### Q: 安装时出现权限错误怎么办？

**A:** 
```bash
# macOS/Linux
sudo chown -R $(whoami) ~/.npm

# 或使用 nvm 管理 Node.js
nvm use 20
npm install
```

### Q: 启动时提示端口被占用？

**A:**
```bash
# 查找占用端口的进程
lsof -i :18789

# 终止进程
kill -9 <PID>

# 或修改配置文件使用其他端口
# config.yaml
server:
  port: 3000  # 使用其他端口
```

### Q: Docker 安装失败？

**A:** 确保 Docker 和 Docker Compose 已正确安装：
```bash
# 检查 Docker 版本
docker --version
docker-compose --version

# 重新构建镜像
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 配置问题

### Q: 如何配置 AI 提供商？

**A:** 在 `config.yaml` 中配置：
```yaml
ai:
  provider: 'claude'  # 或 'openai', 'ollama'
  apiKey: 'your-api-key'
```

### Q: 如何获取 Telegram Bot Token？

**A:**
1. 在 Telegram 中搜索 @BotFather
2. 发送 `/newbot` 命令
3. 按照提示设置 Bot 名称和用户名
4. 复制提供的 Token

### Q: 如何配置多个消息通道？

**A:**
```yaml
channels:
  telegram:
    enabled: true
    botToken: 'token1'
  
  discord:
    enabled: true
    botToken: 'token2'
  
  slack:
    enabled: true
    botToken: 'token3'
```

## 使用问题

### Q: OpenClaw 能做什么？

**A:** OpenClaw 可以帮你：
- 📧 管理邮件（发送、接收、分类、总结）
- 📅 管理日程（创建、修改、提醒）
- ✅ 管理待办事项
- 🔍 搜索信息
- 📝 处理文档
- ⚡ 自动化任务
- 🔧 执行系统命令
- 以及更多...

### Q: 如何添加自定义功能？

**A:** 通过开发插件来扩展功能：
1. 创建插件目录 `plugins/my-plugin/`
2. 编写插件代码
3. 在配置中启用插件

详见 [技能开发指南](../guide/09-skill-development.md)。

### Q: 如何查看日志？

**A:**
```bash
# 查看实时日志
npm run logs

# 或使用 PM2
pm2 logs openclaw

# 查看日志文件
tail -f logs/openclaw.log
```

### Q: 如何备份数据？

**A:**
```bash
# SQLite 备份
cp data/openclaw.db data/openclaw.db.backup

# 完整备份
tar -czvf openclaw-backup.tar.gz data/ config.yaml
```

## 性能问题

### Q: OpenClaw 占用内存太多？

**A:**
1. 减少启用的插件数量
2. 调整缓存配置
3. 限制对话历史长度

```yaml
session:
  maxHistory: 20  # 减少历史记录

cache:
  ttl: 1800  # 减少缓存时间
```

### Q: 响应速度慢？

**A:**
1. 使用更快的 AI 模型
2. 启用缓存
3. 优化插件代码
4. 增加服务器资源

### Q: 如何监控性能？

**A:**
```bash
# 查看系统状态
curl http://localhost:18789/status

# 使用 PM2 监控
pm2 monit
```

## 开发问题

### Q: 如何开发插件？

**A:** 参考 [技能开发指南](../guide/09-skill-development.md)，基本步骤：
1. 创建插件目录
2. 定义插件配置
3. 实现动作处理函数
4. 注册并测试插件

### Q: 如何调试插件？

**A:**
```typescript
// 使用日志
context.tools.logger.debug('Debug info', { data })

// 使用断点
// 在 VS Code 中设置断点
// 运行调试配置
```

### Q: 如何提交 PR？

**A:**
1. Fork 仓库
2. 创建功能分支
3. 提交更改
4. 创建 Pull Request

详见 [贡献指南](../guide/12-contributing.md)。

## 集成问题

### Q: 如何集成到现有系统？

**A:** 使用 OpenClaw API：
```javascript
const response = await fetch('http://localhost:18789/api/v1/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  body: JSON.stringify({
    channel: 'api',
    content: 'Hello!'
  })
})
```

### Q: 支持哪些 AI 模型？

**A:**
- Claude (Anthropic)
- GPT (OpenAI)
- Ollama (本地模型)
- LocalAI (自托管)

### Q: 可以接入自定义 AI 模型吗？

**A:** 可以，通过实现 AI Provider 接口：
```typescript
export default defineAIProvider({
  name: 'my-ai',
  async generate(prompt, options) {
    // 调用你的 AI 模型
    return response
  }
})
```

## 其他问题

### Q: 如何获取帮助？

**A:**
1. 查看 [官方文档](https://docs.openclaw.ai)
2. 搜索 [GitHub Issues](https://github.com/openclaw/openclaw/issues)
3. 加入 [Discord 社区](https://discord.com/invite/clawd)
4. 发送邮件至 support@openclaw.ai

### Q: 如何报告 Bug？

**A:** 在 GitHub 上提交 Issue：
1. 访问 [Issues 页面](https://github.com/openclaw/openclaw/issues)
2. 点击 "New Issue"
3. 选择 "Bug Report" 模板
4. 详细描述问题

### Q: 如何建议新功能？

**A:** 在 GitHub Discussions 中提出：
1. 访问 [Discussions](https://github.com/openclaw/openclaw/discussions)
2. 点击 "New Discussion"
3. 选择 "Ideas" 类别
4. 描述你的想法

---

没有找到你的问题？欢迎在 [Discord](https://discord.com/invite/clawd) 或 [GitHub Issues](https://github.com/openclaw/openclaw/issues) 提问！
