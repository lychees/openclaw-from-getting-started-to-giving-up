# 第五章：安装指南

## 系统要求

### 最低配置

| 资源 | 要求 |
|------|------|
| CPU | 2 核 |
| 内存 | 4 GB |
| 存储 | 10 GB |
| 网络 | 互联网连接 |

### 推荐配置

| 资源 | 要求 |
|------|------|
| CPU | 4 核 |
| 内存 | 8 GB |
| 存储 | 50 GB SSD |
| 网络 | 稳定互联网连接 |

### 支持的操作系统

- macOS 12+
- Ubuntu 20.04+
- Debian 11+
- Windows 10/11 (WSL2)

## 环境准备

### 安装 Node.js

```bash
# macOS (使用 Homebrew)
brew install node

# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证安装
node --version  # v20.x.x
npm --version   # 10.x.x
```

### 安装 Git

```bash
# macOS
brew install git

# Ubuntu/Debian
sudo apt-get install git

# 验证安装
git --version
```

## 安装 OpenClaw

### 方式一：源码安装（推荐）

```bash
# 1. 克隆仓库
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# 2. 安装依赖
npm install

# 3. 编译 TypeScript
npm run build

# 4. 复制配置文件
cp config.example.yaml config.yaml

# 5. 编辑配置
vim config.yaml
```

### 方式二：Docker 安装

```bash
# 1. 克隆仓库
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# 2. 构建镜像
docker build -t openclaw .

# 3. 运行容器
docker run -d \
  --name openclaw \
  -p 18789:18789 \
  -v $(pwd)/config.yaml:/app/config.yaml \
  -v $(pwd)/data:/app/data \
  openclaw
```

### 方式三：Docker Compose

```yaml
# docker-compose.yaml
version: '3.8'

services:
  openclaw:
    build: .
    container_name: openclaw
    ports:
      - "18789:18789"
    volumes:
      - ./config.yaml:/app/config.yaml
      - ./data:/app/data
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

```bash
docker-compose up -d
```

## 配置说明

### 基本配置

```yaml
# config.yaml
server:
  port: 18789
  host: '0.0.0.0'

# AI 提供商配置
ai:
  provider: 'claude'  # 或 'openai', 'ollama'
  apiKey: 'your-api-key'
  model: 'claude-3-opus-20240229'
```

### 配置 Telegram 通道

```yaml
channels:
  telegram:
    enabled: true
    botToken: 'your-telegram-bot-token'
    webhookUrl: 'https://your-domain.com/webhook/telegram'
```

获取 Bot Token：
1. 在 Telegram 中找到 @BotFather
2. 发送 `/newbot` 创建新机器人
3. 复制提供的 Token

### 配置 Discord 通道

```yaml
channels:
  discord:
    enabled: true
    botToken: 'your-discord-bot-token'
    clientId: 'your-client-id'
    guildId: 'your-guild-id'  # 可选
```

创建 Discord Bot：
1. 访问 [Discord Developer Portal](https://discord.com/developers/applications)
2. 创建新 Application
3. 在 Bot 页面获取 Token
4. 在 OAuth2 页面获取 Client ID

## 启动服务

### 开发模式

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

### 后台运行（使用 PM2）

```bash
# 安装 PM2
npm install -g pm2

# 启动服务
pm2 start dist/index.js --name openclaw

# 查看状态
pm2 status

# 查看日志
pm2 logs openclaw

# 重启服务
pm2 restart openclaw

# 停止服务
pm2 stop openclaw
```

## 验证安装

### 检查服务状态

```bash
# 查看进程
curl http://localhost:18789/health

# 预期响应
{ "status": "ok", "version": "1.0.0" }
```

### 测试消息通道

向你的 Telegram Bot 发送消息：
```
/hello
```

如果收到回复，说明安装成功！

## 常见问题

### 端口被占用

```bash
# 查找占用端口的进程
lsof -i :18789

# 终止进程
kill -9 <PID>

# 或修改配置使用其他端口
```

### 依赖安装失败

```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 权限问题

```bash
# 修复权限
sudo chown -R $(whoami) ~/.npm

# 或使用 npx
npx openclaw
```

## 下一步

配置完成后，继续阅读 [第六章：配置详解](./06-configuration.md) 了解更多高级配置选项。
