# 第九章：技能开发

## 技能概述

技能（Skill）是 OpenClaw 的功能扩展单元。通过开发自定义技能，你可以为 OpenClaw 添加任何你想要的功能。

## 技能结构

一个典型的技能包含以下文件：

```
my-skill/
├── index.ts          # 技能入口
├── actions/          # 动作实现
│   ├── action1.ts
│   └── action2.ts
├── config.yaml       # 默认配置
└── README.md         # 技能文档
```

## 创建第一个技能

### 1. 初始化技能

```bash
# 创建技能目录
mkdir -p plugins/hello-skill
cd plugins/hello-skill

# 创建入口文件
touch index.ts
```

### 2. 编写技能代码

```typescript
// plugins/hello-skill/index.ts
import { defineSkill } from 'openclaw'

export default defineSkill({
  // 技能元数据
  name: 'hello',
  version: '1.0.0',
  description: '简单的问候技能',
  author: 'Your Name',
  
  // 配置定义
  config: {
    schema: {
      greeting: {
        type: 'string',
        default: 'Hello',
        description: '问候语'
      },
      language: {
        type: 'string',
        default: 'en',
        enum: ['en', 'zh', 'ja'],
        description: '语言'
      }
    }
  },
  
  // 动作定义
  actions: {
    // 问候动作
    greet: {
      description: '向用户问候',
      params: {
        name: {
          type: 'string',
          required: true,
          description: '用户名称'
        }
      },
      handler: async (params, context) => {
        const { name } = params
        const { config } = context
        
        const greeting = config.greeting
        const message = `${greeting}, ${name}!`
        
        return {
          success: true,
          message
        }
      }
    },
    
    // 告别动作
    goodbye: {
      description: '向用户告别',
      params: {
        name: {
          type: 'string',
          required: true,
          description: '用户名称'
        }
      },
      handler: async (params, context) => {
        const { name } = params
        const messages = {
          en: `Goodbye, ${name}!`,
          zh: `再见，${name}！`,
          ja: `さようなら、${name}さん！`
        }
        
        const message = messages[context.config.language]
        
        return {
          success: true,
          message
        }
      }
    }
  }
})
```

### 3. 注册技能

在 `config.yaml` 中添加技能：

```yaml
plugins:
  enabled:
    - hello
```

### 4. 测试技能

```
用户: 使用 hello 技能向张三问候

OpenClaw: Hello, 张三!
```

## 技能 API

### defineSkill

定义一个技能的核心函数。

```typescript
interface SkillDefinition {
  name: string           // 技能名称（唯一）
  version: string        // 版本号
  description: string    // 技能描述
  author?: string        // 作者
  
  config?: {             // 配置定义
    schema: ConfigSchema
  }
  
  actions: {             // 动作集合
    [key: string]: ActionDefinition
  }
  
  hooks?: {              // 生命周期钩子
    onInstall?: () => Promise<void>
    onUninstall?: () => Promise<void>
    onEnable?: () => Promise<void>
    onDisable?: () => Promise<void>
  }
}
```

### ActionDefinition

定义一个动作。

```typescript
interface ActionDefinition {
  description: string    // 动作描述
  params?: {             // 参数定义
    [key: string]: ParamDefinition
  }
  handler: ActionHandler // 处理函数
}

interface ParamDefinition {
  type: 'string' | 'number' | 'boolean' | 'array' | 'object'
  required?: boolean
  default?: any
  description?: string
  enum?: any[]
}

type ActionHandler = (
  params: Record<string, any>,
  context: ActionContext
) => Promise<ActionResult>
```

### ActionContext

动作执行上下文。

```typescript
interface ActionContext {
  // 技能配置
  config: Record<string, any>
  
  // 用户信息
  user: {
    id: string
    name: string
    preferences: Record<string, any>
  }
  
  // 会话信息
  session: {
    id: string
    messages: Message[]
  }
  
  // 工具函数
  tools: {
    http: HttpClient
    fs: FileSystem
    db: Database
    cache: Cache
    logger: Logger
  }
  
  // 调用其他技能
  call: (skill: string, action: string, params: any) => Promise<any>
}
```

## 实战：邮件技能

### 完整示例

```typescript
// plugins/email/index.ts
import { defineSkill } from 'openclaw'
import { ImapFlow } from 'imapflow'
import nodemailer from 'nodemailer'

export default defineSkill({
  name: 'email',
  version: '1.0.0',
  description: '邮件管理技能',
  
  config: {
    schema: {
      imap: {
        type: 'object',
        required: true,
        properties: {
          host: { type: 'string', required: true },
          port: { type: 'number', default: 993 },
          secure: { type: 'boolean', default: true },
          auth: {
            type: 'object',
            required: true,
            properties: {
              user: { type: 'string', required: true },
              pass: { type: 'string', required: true }
            }
          }
        }
      },
      smtp: {
        type: 'object',
        required: true,
        properties: {
          host: { type: 'string', required: true },
          port: { type: 'number', default: 587 },
          secure: { type: 'boolean', default: false },
          auth: {
            type: 'object',
            required: true,
            properties: {
              user: { type: 'string', required: true },
              pass: { type: 'string', required: true }
            }
          }
        }
      }
    }
  },
  
  actions: {
    // 发送邮件
    send: {
      description: '发送邮件',
      params: {
        to: { type: 'string', required: true },
        subject: { type: 'string', required: true },
        body: { type: 'string', required: true },
        html: { type: 'string', required: false },
        attachments: { type: 'array', required: false }
      },
      handler: async (params, context) => {
        const { to, subject, body, html, attachments } = params
        const { config, tools } = context
        
        try {
          const transporter = nodemailer.createTransporter(config.smtp)
          
          await transporter.sendMail({
            from: config.smtp.auth.user,
            to,
            subject,
            text: body,
            html,
            attachments
          })
          
          tools.logger.info(`Email sent to ${to}`)
          
          return {
            success: true,
            message: `邮件已成功发送给 ${to}`
          }
        } catch (error) {
          tools.logger.error('Failed to send email:', error)
          throw new Error(`发送邮件失败: ${error.message}`)
        }
      }
    },
    
    // 读取邮件
    read: {
      description: '读取邮件',
      params: {
        limit: { type: 'number', default: 10 },
        folder: { type: 'string', default: 'INBOX' },
        unreadOnly: { type: 'boolean', default: false }
      },
      handler: async (params, context) => {
        const { limit, folder, unreadOnly } = params
        const { config, tools } = context
        
        const client = new ImapFlow(config.imap)
        
        try {
          await client.connect()
          const lock = await client.getLock(folder)
          
          try {
            const searchCriteria = unreadOnly ? { unseen: true } : { all: true }
            const messages = await client.fetch(searchCriteria, {
              envelope: true,
              bodyStructure: true,
              bodyParts: ['text']
            }, { limit })
            
            const emails = []
            for await (const message of messages) {
              emails.push({
                id: message.uid,
                subject: message.envelope.subject,
                from: message.envelope.from.map(f => f.address),
                date: message.envelope.date,
                body: message.bodyParts.get('text')?.toString()
              })
            }
            
            return {
              success: true,
              data: emails,
              message: `获取到 ${emails.length} 封邮件`
            }
          } finally {
            lock.release()
          }
        } finally {
          await client.logout()
        }
      }
    },
    
    // 搜索邮件
    search: {
      description: '搜索邮件',
      params: {
        query: { type: 'string', required: true },
        folder: { type: 'string', default: 'INBOX' },
        limit: { type: 'number', default: 20 }
      },
      handler: async (params, context) => {
        const { query, folder, limit } = params
        const { config } = context
        
        // 实现搜索逻辑
        // ...
        
        return {
          success: true,
          data: [],
          message: `搜索 "${query}" 完成`
        }
      }
    }
  }
})
```

## 技能发布

### 打包技能

```bash
# 创建技能包
cd plugins/my-skill
npm pack

# 生成 my-skill-1.0.0.tgz
```

### 发布到市场

```bash
# 登录 ClawHub
openclaw login

# 发布技能
openclaw publish

# 或手动上传
openclaw publish --file my-skill-1.0.0.tgz
```

## 最佳实践

### 1. 错误处理

```typescript
handler: async (params, context) => {
  try {
    // 执行业务逻辑
    const result = await doSomething()
    return { success: true, data: result }
  } catch (error) {
    context.tools.logger.error('Action failed:', error)
    return {
      success: false,
      error: error.message
    }
  }
}
```

### 2. 参数验证

```typescript
params: {
  email: {
    type: 'string',
    required: true,
    validate: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(value)
    }
  }
}
```

### 3. 日志记录

```typescript
handler: async (params, context) => {
  const { tools } = context
  
  tools.logger.info('Starting action', { params })
  
  // 执行业务逻辑
  
  tools.logger.info('Action completed', { result })
}
```

### 4. 配置管理

```typescript
// 使用环境变量存储敏感信息
config: {
  schema: {
    apiKey: {
      type: 'string',
      required: true,
      fromEnv: 'MY_SKILL_API_KEY'  // 从环境变量读取
    }
  }
}
```

---

下一章：[第十章：系统定制](./10-customization.md)
