# 故障排查

## 问题诊断流程

```
遇到问题
    ↓
查看日志
    ↓
确定问题类型
    ↓
查找解决方案
    ↓
尝试修复
    ↓
验证修复
```

## 日志查看

### 查看实时日志

```bash
# 开发模式
npm run dev

# 生产模式
npm run logs

# PM2
pm2 logs openclaw

# 日志文件
tail -f logs/openclaw.log
```

### 日志级别

```yaml
# config.yaml
logging:
  level: 'debug'  # debug, info, warn, error
```

| 级别 | 说明 | 使用场景 |
|------|------|----------|
| `debug` | 详细调试信息 | 开发调试 |
| `info` | 一般信息 | 正常运行 |
| `warn` | 警告信息 | 需要注意 |
| `error` | 错误信息 | 需要处理 |

## 常见问题

### 启动失败

#### 症状
```
Error: Cannot find module 'express'
```

#### 原因
依赖未正确安装

#### 解决方案
```bash
# 重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 重新编译
npm run build
```

---

#### 症状
```
Error: EADDRINUSE: address already in use :::18789
```

#### 原因
端口被其他进程占用

#### 解决方案
```bash
# 查找占用进程
lsof -i :18789

# 终止进程
kill -9 <PID>

# 或修改端口
# config.yaml
server:
  port: 3000
```

---

#### 症状
```
Error: Cannot find module './config.yaml'
```

#### 原因
配置文件不存在

#### 解决方案
```bash
# 复制示例配置
cp config.example.yaml config.yaml

# 编辑配置
vim config.yaml
```

### 连接问题

#### 症状
Telegram Bot 不响应消息

#### 诊断步骤

1. **检查 Token**
```bash
# 验证 Token
curl "https://api.telegram.org/bot<YOUR_TOKEN>/getMe"
```

2. **检查 Webhook**
```bash
# 查看当前 Webhook 设置
curl "https://api.telegram.org/bot<YOUR_TOKEN>/getWebhookInfo"

# 删除 Webhook（使用轮询模式）
curl "https://api.telegram.org/bot<YOUR_TOKEN>/deleteWebhook"
```

3. **检查日志**
```bash
# 查看 Telegram 相关日志
grep -i telegram logs/openclaw.log
```

#### 解决方案

```yaml
# config.yaml
channels:
  telegram:
    enabled: true
    botToken: 'YOUR_TOKEN'
    polling: true  # 使用轮询模式
    # webhookUrl: 'https://your-domain.com/webhook/telegram'
```

---

#### 症状
Discord Bot 离线

#### 诊断步骤

1. **检查 Bot Token**
   - 访问 [Discord Developer Portal](https://discord.com/developers/applications)
   - 确认 Token 正确

2. **检查权限**
   - 确认 Bot 已加入服务器
   - 确认有足够的权限

3. **检查日志**
```bash
grep -i discord logs/openclaw.log
```

#### 解决方案

1. **重新生成 Token**
   - 在 Discord Developer Portal 中重置 Token
   - 更新配置文件

2. **检查权限设置**
   - Bot 需要以下权限：
     - Send Messages
     - Read Message History
     - View Channels

### AI 响应问题

#### 症状
AI 不响应或响应超时

#### 诊断步骤

1. **检查 API Key**
```bash
# 测试 Claude API
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: YOUR_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-3-opus-20240229",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

2. **检查日志**
```bash
grep -i "ai\|claude\|openai" logs/openclaw.log
```

3. **检查网络**
```bash
# 测试网络连接
ping api.anthropic.com
```

#### 解决方案

```yaml
# config.yaml
ai:
  provider: 'claude'
  apiKey: 'YOUR_API_KEY'
  # 增加超时时间
  timeout: 60000  # 60秒
```

### 数据库问题

#### 症状
数据无法保存

#### 诊断步骤

1. **检查数据库连接**
```bash
# SQLite
ls -la data/openclaw.db

# PostgreSQL
psql -h localhost -U openclaw -d openclaw
```

2. **检查日志**
```bash
grep -i "database\|sqlite\|postgresql" logs/openclaw.log
```

#### 解决方案

**SQLite:**
```bash
# 修复数据库
sqlite3 data/openclaw.db ".recover" | sqlite3 data/openclaw.db.fixed
mv data/openclaw.db data/openclaw.db.backup
mv data/openclaw.db.fixed data/openclaw.db
```

**PostgreSQL:**
```bash
# 检查连接
psql -h localhost -U openclaw -c "SELECT 1"

# 重启数据库
sudo systemctl restart postgresql
```

### 插件问题

#### 症状
插件无法加载

#### 诊断步骤

1. **检查插件目录**
```bash
ls -la plugins/
```

2. **检查配置文件**
```yaml
# config.yaml
plugins:
  enabled:
    - email  # 确保插件在列表中
```

3. **查看插件日志**
```bash
grep -i "plugin\|email" logs/openclaw.log
```

#### 解决方案

```bash
# 重新安装插件依赖
cd plugins/email
npm install

# 重新编译插件
npm run build

# 重启服务
npm restart
```

### 性能问题

#### 症状
响应缓慢

#### 诊断步骤

1. **查看资源使用**
```bash
# CPU/内存
top -p $(pgrep -d',' node)

# 磁盘使用
df -h

# 网络连接
netstat -an | grep 18789
```

2. **查看性能指标**
```bash
curl http://localhost:18789/status
```

#### 解决方案

**优化配置：**
```yaml
# config.yaml
session:
  maxHistory: 20  # 减少历史记录

cache:
  enabled: true
  ttl: 1800

logging:
  level: 'warn'  # 减少日志输出
```

**增加资源：**
```bash
# 使用 PM2 集群模式
pm2 start dist/index.js -i max
```

## 调试技巧

### 使用调试器

```bash
# VS Code 调试
# 1. 在代码中设置断点
# 2. 运行调试配置

# Node.js 调试
node --inspect-brk dist/index.js
```

### 添加调试日志

```typescript
// 在插件代码中
handler: async (params, context) => {
  const { tools } = context
  
  // 添加调试日志
  tools.logger.debug('Action started', { params })
  
  try {
    const result = await doSomething()
    tools.logger.debug('Action completed', { result })
    return { success: true, data: result }
  } catch (error) {
    tools.logger.error('Action failed', { error: error.message, stack: error.stack })
    throw error
  }
}
```

### 网络调试

```bash
# 抓包分析
sudo tcpdump -i lo0 port 18789 -w openclaw.pcap

# HTTP 请求分析
curl -v http://localhost:18789/health
```

## 恢复备份

### 数据恢复

```bash
# 停止服务
pm2 stop openclaw

# 恢复数据库备份
cp data/openclaw.db.backup data/openclaw.db

# 恢复配置
cp config.yaml.backup config.yaml

# 重启服务
pm2 start openclaw
```

### 完全重置

```bash
# 停止服务
pm2 stop openclaw
pm2 delete openclaw

# 删除数据
rm -rf data/*

# 重置配置
cp config.example.yaml config.yaml

# 重新安装依赖
rm -rf node_modules
npm install

# 重新启动
npm run build
pm2 start dist/index.js --name openclaw
```

## 获取帮助

如果以上方法无法解决问题：

1. **收集信息**
   - 错误日志
   - 配置文件（脱敏后）
   - 系统信息（OS、Node.js 版本等）

2. **提交 Issue**
   - 访问 [GitHub Issues](https://github.com/openclaw/openclaw/issues)
   - 使用 "Bug Report" 模板
   - 附上收集的信息

3. **社区求助**
   - 加入 [Discord](https://discord.com/invite/clawd)
   - 在 #help 频道提问
   - 提供详细信息

---

更多问题？访问 [GitHub Issues](https://github.com/openclaw/openclaw/issues) 或加入 [Discord 社区](https://discord.com/invite/clawd)！
