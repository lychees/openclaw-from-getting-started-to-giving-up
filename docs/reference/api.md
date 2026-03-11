# API 文档

## REST API

OpenClaw 提供 RESTful API 供外部应用调用。

### 基础信息

- **Base URL**: `http://localhost:18789/api/v1`
- **认证方式**: Bearer Token
- **Content-Type**: `application/json`

### 认证

在请求头中添加认证信息：

```http
Authorization: Bearer YOUR_API_TOKEN
```

## 消息接口

### 发送消息

```http
POST /messages
```

**请求体：**

```json
{
  "channel": "telegram",
  "userId": "123456789",
  "content": "Hello, OpenClaw!"
}
```

**响应：**

```json
{
  "success": true,
  "data": {
    "id": "msg_123",
    "content": "Hello! How can I help you?",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### 获取消息历史

```http
GET /messages?userId=123456789&limit=10
```

**响应：**

```json
{
  "success": true,
  "data": [
    {
      "id": "msg_123",
      "content": "Hello!",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## 技能接口

### 列出所有技能

```http
GET /skills
```

**响应：**

```json
{
  "success": true,
  "data": [
    {
      "name": "email",
      "version": "1.0.0",
      "description": "邮件管理"
    },
    {
      "name": "calendar",
      "version": "1.0.0",
      "description": "日历管理"
    }
  ]
}
```

### 执行技能动作

```http
POST /skills/{skillName}/actions/{actionName}
```

**请求体：**

```json
{
  "params": {
    "to": "example@email.com",
    "subject": "Test",
    "body": "Hello!"
  }
}
```

**响应：**

```json
{
  "success": true,
  "data": {
    "message": "邮件已发送"
  }
}
```

## 会话接口

### 获取会话信息

```http
GET /sessions/{sessionId}
```

**响应：**

```json
{
  "success": true,
  "data": {
    "id": "sess_123",
    "userId": "user_456",
    "messages": [],
    "context": {}
  }
}
```

### 清除会话

```http
DELETE /sessions/{sessionId}
```

**响应：**

```json
{
  "success": true,
  "message": "会话已清除"
}
```

## 配置接口

### 获取配置

```http
GET /config
```

**响应：**

```json
{
  "success": true,
  "data": {
    "server": {
      "port": 18789
    },
    "channels": {
      "telegram": {
        "enabled": true
      }
    }
  }
}
```

### 更新配置

```http
PUT /config
```

**请求体：**

```json
{
  "logging": {
    "level": "debug"
  }
}
```

**响应：**

```json
{
  "success": true,
  "message": "配置已更新"
}
```

## 状态接口

### 健康检查

```http
GET /health
```

**响应：**

```json
{
  "status": "ok",
  "version": "1.0.0",
  "uptime": 3600
}
```

### 系统状态

```http
GET /status
```

**响应：**

```json
{
  "success": true,
  "data": {
    "version": "1.0.0",
    "uptime": 3600,
    "memory": {
      "used": 128,
      "total": 512
    },
    "channels": {
      "telegram": "connected",
      "discord": "disconnected"
    }
  }
}
```

## WebSocket API

### 连接

```javascript
const ws = new WebSocket('ws://localhost:18789/ws')

ws.onopen = () => {
  console.log('Connected')
}

ws.onmessage = (event) => {
  const message = JSON.parse(event.data)
  console.log('Received:', message)
}
```

### 发送消息

```javascript
ws.send(JSON.stringify({
  type: 'message',
  content: 'Hello!'
}))
```

### 消息格式

**客户端 → 服务器：**

```json
{
  "type": "message",
  "content": "Hello!",
  "context": {}
}
```

**服务器 → 客户端：**

```json
{
  "type": "response",
  "content": "Hello! How can I help you?",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 错误处理

### 错误响应格式

```json
{
  "success": false,
  "error": {
    "code": "INVALID_PARAMETER",
    "message": "Missing required parameter: content"
  }
}
```

### 错误码

| 错误码 | 说明 | HTTP 状态码 |
|--------|------|-------------|
| `UNAUTHORIZED` | 未授权 | 401 |
| `FORBIDDEN` | 禁止访问 | 403 |
| `NOT_FOUND` | 资源不存在 | 404 |
| `INVALID_PARAMETER` | 参数错误 | 400 |
| `INTERNAL_ERROR` | 内部错误 | 500 |
| `RATE_LIMITED` | 请求过于频繁 | 429 |

## SDK

### JavaScript/TypeScript

```bash
npm install @openclaw/sdk
```

```typescript
import { OpenClawClient } from '@openclaw/sdk'

const client = new OpenClawClient({
  baseUrl: 'http://localhost:18789',
  apiKey: 'your-api-key'
})

// 发送消息
const response = await client.messages.send({
  channel: 'telegram',
  userId: '123456789',
  content: 'Hello!'
})

// 执行技能
const result = await client.skills.execute('email', 'send', {
  to: 'example@email.com',
  subject: 'Test',
  body: 'Hello!'
})
```

### Python

```bash
pip install openclaw
```

```python
from openclaw import Client

client = Client(
    base_url='http://localhost:18789',
    api_key='your-api-key'
)

# 发送消息
response = client.messages.send(
    channel='telegram',
    user_id='123456789',
    content='Hello!'
)

# 执行技能
result = client.skills.execute('email', 'send', {
    'to': 'example@email.com',
    'subject': 'Test',
    'body': 'Hello!'
})
```

## 速率限制

- 默认限制：100 请求/分钟
- 超过限制返回 `429 Too Many Requests`
- 在响应头中查看限制信息：
  - `X-RateLimit-Limit`: 限制数量
  - `X-RateLimit-Remaining`: 剩余次数
  - `X-RateLimit-Reset`: 重置时间
