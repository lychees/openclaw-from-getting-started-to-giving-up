#!/bin/bash

# OpenClaw 文档 GitHub 仓库初始化脚本
# 使用方法: ./setup-github.sh

set -e

REPO_URL="https://github.com/lychees/openclaw-from-getting-started-to-giving-up"

echo "=========================================="
echo "OpenClaw 文档 GitHub 仓库初始化"
echo "=========================================="
echo ""

# 检查 git
echo "[1/5] 检查 Git 安装..."
if ! command -v git &> /dev/null; then
    echo "错误: Git 未安装，请先安装 Git"
    exit 1
fi
echo "✓ Git 已安装"
echo ""

# 检查 GitHub CLI（可选）
echo "[2/5] 检查 GitHub CLI..."
if command -v gh &> /dev/null; then
    echo "✓ GitHub CLI 已安装"
    USE_GH=true
else
    echo "⚠ GitHub CLI 未安装，将使用手动方式"
    USE_GH=false
fi
echo ""

# 初始化 Git 仓库
echo "[3/5] 初始化 Git 仓库..."
if [ -d ".git" ]; then
    echo "✓ Git 仓库已存在"
else
    git init
    echo "✓ Git 仓库已初始化"
fi
echo ""

# 配置 Git 用户信息
echo "[4/5] 配置 Git 用户信息..."
if [ -z "$(git config user.name)" ]; then
    read -p "请输入你的 Git 用户名: " git_name
    git config user.name "$git_name"
fi

if [ -z "$(git config user.email)" ]; then
    read -p "请输入你的 Git 邮箱: " git_email
    git config user.email "$git_email"
fi
echo "✓ Git 用户信息已配置"
echo ""

# 添加文件并提交
echo "[5/5] 添加文件并提交..."
git add .
git commit -m "Initial commit: OpenClaw 完全指南"
echo "✓ 文件已提交"
echo ""

# 连接到远程仓库
echo "=========================================="
echo "连接到远程仓库"
echo "=========================================="
echo ""

if [ "$USE_GH" = true ]; then
    echo "使用 GitHub CLI 创建仓库..."
    gh repo create lychees/openclaw-from-getting-started-to-giving-up \
        --public \
        --description "OpenClaw 完全指南 - 从入门到放弃" \
        --source=. \
        --remote=origin \
        --push
    echo "✓ 仓库已创建并推送"
else
    echo "请手动在 GitHub 上创建仓库:"
    echo "1. 访问 https://github.com/new"
    echo "2. 仓库名称: openclaw-from-getting-started-to-giving-up"
    echo "3. 描述: OpenClaw 完全指南 - 从入门到放弃"
    echo "4. 选择 Public"
    echo "5. 点击 'Create repository'"
    echo ""
    read -p "创建完成后按回车继续..."
    echo ""
    
    # 添加远程仓库
    git remote add origin "$REPO_URL.git" 2>/dev/null || echo "远程仓库已存在"
    
    # 推送到 GitHub
    echo "推送到 GitHub..."
    git branch -M main
    git push -u origin main
    echo "✓ 代码已推送到 GitHub"
fi

echo ""
echo "=========================================="
echo "完成！"
echo "=========================================="
echo ""
echo "仓库地址: $REPO_URL"
echo ""
echo "下一步:"
echo "1. 设置 GitHub Pages（可选）"
echo "2. 配置自动部署（可选）"
echo ""
