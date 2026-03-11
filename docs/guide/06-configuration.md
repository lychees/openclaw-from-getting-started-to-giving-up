# 第六章：配置详解

## 配置文件结构

OpenClaw 使用 YAML 格式进行配置，配置文件默认位于项目根目录的 `config.yaml`。

## 完整配置示例

```yaml
# ============================================
# OpenClaw 配置文件
# ============================================

# 服务器配置
server:
  port: 18789
  host: '0.0.0.0'
  cors:
    enabled: true
    origins: ['http://localhost:3000']

# AI 引擎配置
ai:
  # 默认提供商
  provider: 'claude'
  
  # Claude 配置
  claude:
    apiKey: '${CLAUDE_API_KEY}'
    model: 'claude-3-opus-20240229'
    maxTokens: 4096
    temperature: 0.7
  
  # OpenAI 配置
  openai:
    apiKey: '${OPENAI_API_KEY}'
    model: 'gpt-4'
    maxTokens: 4096
    temperature: 0.7
  
  # Ollama 配置（本地模型）
  ollama:
    baseUrl: 'http://localhost:11434'
    model: 'llama2'

# 消息通道配置
channels:
  telegram:
    enabled: true
    botToken: '${TELEGRAM_BOT_TOKEN}'
    webhookUrl: '${WEBHOOK_URL}/telegram'
    polling: false  # true 表示使用轮询而非 webhook
  
  discord:
    enabled: false
    botToken: '${DISCORD_BOT_TOKEN}'
    clientId: '${DISCORD_CLIENT_ID}'
    guildId: '${DISCORD_GUILD_ID}'
  
  slack:
    enabled: false
    botToken: '${SLACK_BOT_TOKEN}'
    signingSecret: '${SLACK_SIGNING_SECRET}'
  
  whatsapp:
    enabled: false
    sessionName: 'openclaw'

# 存储配置
storage:
  type: 'sqlite'  # sqlite, postgresql, mongodb
  
  sqlite:
    path: './data/openclaw.db'
  
  postgresql:
    host: 'localhost'
    port: 5432
    database: 'openclaw'
    username: 'openclaw'
    password: '${DB_PASSWORD}'
  
  mongodb:
    uri: '${MONGODB_URI}'

# 缓存配置
cache:
  type: 'memory'  # memory, redis
  ttl: 3600  # 缓存时间（秒）
  
  redis:
    host: 'localhost'
    port: 6379
    password: '${REDIS_PASSWORD}'

# 插件配置
plugins:
  # 启用的插件列表
  enabled:
    - email
    - calendar
    - todo
    - weather
    - news
  
  # 插件目录
  directory: './plugins'
  
  # 插件配置
  config:
    email:
      imap:
        host: 'imap.gmail.com'
        port: 993
        secure: true
        auth:
          user: '${EMAIL_USER}'
          pass: '${EMAIL_PASS}'
      smtp:
        host: 'smtp.gmail.com'
        port: 587
        secure: false
    
    calendar:
      provider: 'google'
      credentials:
        clientId: '${GOOGLE_CLIENT_ID}'
        clientSecret: '${GOOGLE_CLIENT_SECRET}'

# 日志配置
logging:
  level: 'info'  # debug, info, warn, error
  format: 'json'  # json, text
  output: 'console'  # console, file
  
  file:
    path: './logs/openclaw.log'
    maxSize: '10MB'
    maxFiles: 5

# 安全配置
security:
  # 加密密钥（用于敏感数据）
  encryptionKey: '${ENCRYPTION_KEY}'
  
  # 请求限制
  rateLimit:
    enabled: true
    windowMs: 60000  # 1 分钟
    maxRequests: 100
  
  # 允许的命令（白名单）
  allowedCommands:
    - 'ls'
    - 'cat'
    - 'grep'
    - 'curl'

# 会话配置
session:
  # 会话超时时间（分钟）
  timeout: 30
  
  # 最大对话历史长度
  maxHistory: 50
  
  # 持久化会话
  persistent: true
```

## 环境变量

OpenClaw 支持通过环境变量覆盖配置文件中的值。

### 命名规则

```
配置项: ai.claude.apiKey
环境变量: AI_CLAUDE_APIKEY
```

### 常用环境变量

| 变量名 | 说明 |
|--------|------|
| `CLAUDE_API_KEY` | Claude API 密钥 |
| `OPENAI_API_KEY` | OpenAI API 密钥 |
| `TELEGRAM_BOT_TOKEN` | Telegram Bot Token |
| `DISCORD_BOT_TOKEN` | Discord Bot Token |
| `DB_PASSWORD` | 数据库密码 |
| `ENCRYPTION_KEY` | 加密密钥 |

### 使用 .env 文件

```bash
# .env
CLAUDE_API_KEY=sk-xxx
TELEGRAM_BOT_TOKEN=123456:ABC-DEF
DB_PASSWORD=secret
```

```bash
# 加载环境变量
source .env

# 或使用 dotenv
npm install dotenv
```

## 多环境配置

### 开发环境

```yaml
# config.development.yaml
server:
  port: 18789

logging:
  level: 'debug'

ai:
  provider: 'ollama'  # 使用本地模型节省成本
```

### 生产环境

```yaml
# config.production.yaml
server:
  port: 80

logging:
  level: 'warn'
  
cache:
  type: 'redis'
  
storage:
  type: 'postgresql'
```

### 切换环境

```bash
# 设置环境变量
export NODE_ENV=production

# 或使用命令行参数
npm start -- --config config.production.yaml
```

## 配置验证

OpenClaw 启动时会自动验证配置。

### 验证命令

```bash
# 验证配置
npm run config:validate

# 预期输出
✓ Server configuration valid
✓ AI configuration valid
✓ Channel configuration valid
✓ Storage configuration valid
✓ All configurations are valid!
```

### 常见错误

| 错误 | 原因 | 解决 |
|------|------|------|
| `Missing required field: ai.apiKey` | API 密钥未设置 | 添加环境变量或配置文件 |
| `Invalid channel token` | 通道 Token 格式错误 | 检查 Token 是否正确 |
| `Database connection failed` | 数据库连接失败 | 检查数据库配置和网络 |

## 配置热重载

OpenClaw 支持部分配置的热重载，无需重启服务。

### 支持热重载的配置

- 插件列表
- 日志级别
- 通道启用状态
- 缓存配置

### 重载命令

```bash
# 发送重载信号
kill -HUP <PID>

# 或使用 CLI
openclaw config reload
```

## 安全配置最佳实践

### 1. 使用环境变量存储敏感信息

```yaml
# ❌ 不推荐
ai:
  apiKey: 'sk-actual-key-here'

# ✅ 推荐
ai:
  apiKey: '${CLAUDE_API_KEY}'
```

### 2. 限制文件权限

```bash
chmod 600 config.yaml
chmod 700 data/
```

### 3. 使用加密存储

```yaml
security:
  encryptionKey: '${ENCRYPTION_KEY}'  # 32 字节密钥
```

### 4. 启用请求限制

```yaml
security:
  rateLimit:
    enabled: true
    windowMs: 60000
    maxRequests: 100
```

## 配置模板

### 最小配置（快速开始）

```yaml
ai:
  provider: 'claude'
  apiKey: '${CLAUDE_API_KEY}'

channels:
  telegram:
    enabled: true
    botToken: '${TELEGRAM_BOT_TOKEN}'
```

### 完整配置（生产环境）

```yaml
# 参考上方的完整配置示例
```

---

下一章：[第七章：基础使用](./07-basic-usage.md)
