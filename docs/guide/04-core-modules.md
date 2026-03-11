# 第四章：核心模块

## 模块概览

OpenClaw 的核心模块构成了系统的骨架，每个模块都有明确的职责和清晰的接口。

## Agent 模块

### 职责
Agent 是 OpenClaw 的"大脑"，负责理解用户意图、制定执行计划、协调技能执行。

### 核心功能

#### 意图识别
```typescript
interface Intent {
  action: string;      // 动作类型
  target: string;      // 操作对象
  params: Record<string, any>;  // 参数
  confidence: number;  // 置信度
}
```

#### 上下文管理
- 对话历史维护
- 用户偏好记忆
- 会话状态跟踪

#### 执行计划生成
```typescript
interface ExecutionPlan {
  steps: Step[];
  fallback?: Step;
  timeout: number;
}

interface Step {
  skill: string;
  action: string;
  params: any;
  retry?: number;
}
```

### 工作流程

```
用户输入 → 意图识别 → 上下文加载 → 计划生成 → 执行 → 结果返回
```

## Channels 模块

### 职责
统一管理各种消息通道的连接和消息格式转换。

### 支持的通道

| 通道 | 适配器 | 特点 |
|------|--------|------|
| Telegram | TelegramAdapter | Webhook + 轮询 |
| Discord | DiscordAdapter | Gateway 连接 |
| Slack | SlackAdapter | Socket Mode |
| WhatsApp | WhatsAppAdapter | Web 模拟 |

### 消息格式

统一的消息格式：

```typescript
interface Message {
  id: string;
  channel: string;
  user: User;
  content: string;
  attachments?: Attachment[];
  timestamp: Date;
}

interface User {
  id: string;
  name: string;
  platform: string;
}
```

## Plugins 模块

### 职责
提供插件注册、加载、执行的全生命周期管理。

### 插件结构

```
plugins/
├── email/
│   ├── index.ts
│   ├── actions/
│   │   ├── send.ts
│   │   ├── read.ts
│   │   └── delete.ts
│   └── config.json
├── calendar/
│   └── ...
└── todo/
    └── ...
```

### 插件定义

```typescript
// plugins/email/index.ts
export default definePlugin({
  name: 'email',
  version: '1.0.0',
  description: '邮件管理插件',
  
  config: {
    schema: {
      imap: {
        host: { type: 'string', required: true },
        port: { type: 'number', default: 993 },
        secure: { type: 'boolean', default: true }
      }
    }
  },
  
  actions: {
    send: {
      description: '发送邮件',
      params: {
        to: { type: 'string', required: true },
        subject: { type: 'string', required: true },
        body: { type: 'string', required: true }
      },
      handler: sendEmail
    },
    
    read: {
      description: '读取邮件',
      params: {
        limit: { type: 'number', default: 10 }
      },
      handler: readEmails
    }
  }
})
```

## Sessions 模块

### 职责
管理用户会话状态，支持持久化存储。

### 会话数据结构

```typescript
interface Session {
  id: string;
  userId: string;
  channel: string;
  
  // 对话历史
  messages: Message[];
  
  // 用户上下文
  context: {
    preferences: Record<string, any>;
    memory: string[];
    state: Record<string, any>;
  };
  
  // 元数据
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}
```

### 存储后端

| 后端 | 适用场景 | 配置 |
|------|----------|------|
| SQLite | 单用户/开发 | 文件存储 |
| PostgreSQL | 多用户/生产 | 数据库存储 |
| Redis | 高性能缓存 | 内存存储 |

## Tools 模块

### 职责
提供系统级工具函数，供技能和 Agent 调用。

### 工具分类

#### 文件操作
```typescript
// 读取文件
const content = await tools.fs.read('/path/to/file')

// 写入文件
await tools.fs.write('/path/to/file', content)

// 列出目录
const files = await tools.fs.list('/path/to/dir')
```

#### 网络请求
```typescript
// HTTP 请求
const response = await tools.http.get('https://api.example.com')

// 带认证请求
const data = await tools.http.post(url, body, {
  headers: { Authorization: 'Bearer token' }
})
```

#### 系统命令
```typescript
// 执行命令
const result = await tools.shell.exec('ls -la')

// 后台执行
const process = await tools.shell.spawn('long-running-task')
```

## Config 模块

### 职责
管理系统配置，支持动态重载。

### 配置层次

```
配置优先级（高 → 低）：
环境变量 > 用户配置 > 项目配置 > 默认配置
```

### 配置文件

```yaml
# config.yaml
server:
  port: 18789
  host: '127.0.0.1'

ai:
  provider: 'claude'
  apiKey: '${CLAUDE_API_KEY}'
  model: 'claude-3-opus-20240229'

channels:
  telegram:
    enabled: true
    botToken: '${TELEGRAM_BOT_TOKEN}'
  
  discord:
    enabled: false
    botToken: '${DISCORD_BOT_TOKEN}'

plugins:
  - email
  - calendar
  - todo

storage:
  type: 'sqlite'
  path: './data.db'
```

## 模块间通信

### 事件驱动架构

```typescript
// 发布事件
eventBus.emit('message:received', message)

// 订阅事件
eventBus.on('message:received', async (message) => {
  await agent.process(message)
})
```

### 核心事件

| 事件 | 说明 | 参数 |
|------|------|------|
| `message:received` | 收到消息 | Message |
| `message:sent` | 发送消息 | Message |
| `skill:executing` | 技能执行中 | { skill, action } |
| `skill:completed` | 技能完成 | { skill, action, result } |
| `skill:failed` | 技能失败 | { skill, action, error } |

---

下一章：[第五章：安装指南](./05-installation.md)
