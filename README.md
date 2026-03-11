# International AI Deploy - CodeBuddy 插件

[![CodeBuddy Plugin](https://img.shields.io/badge/CodeBuddy-Plugin-blue.svg)](https://www.codebuddy.ai)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](https://github.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

一个强大的 CodeBuddy 插件，帮助开发者轻松部署和配置国际 AI 模型（GPT、Claude、Gemini），只需提供三个简单参数：`baseurl`、`provider` 和 `api-key`。

## ✨ 功能特点

- **一键部署**：只需 3 个输入即可部署 AI 模型
- **多提供商支持**：支持 OpenAI (GPT)、Anthropic (Claude)、Google (Gemini) 和自定义提供商
- **智能配置**：自动生成优化的模型配置
- **模板系统**：内置热门 AI 提供商的配置模板
- **无缝集成**：与 CodeBuddy 的 AI 模型系统完美集成
- **安全存储**：本地 API 密钥存储，最佳安全实践

## 🚀 快速开始

### 安装

从 GitHub 安装插件：

```bash
/plugin install https://github.com/你的用户名/international-ai-deploy-plugin
```

### 使用方法

添加新的 AI 模型，只需使用以下命令之一：

- `Add AI Model` - 通用模型配置
- `Configure OpenAI` - 配置 GPT 模型
- `Configure Claude (Anthropic)` - 配置 Claude 模型
- `Configure Gemini (Google)` - 配置 Gemini 模型

### 配置示例

#### GPT-4o 配置
```json
{
  "models": [
    {
      "id": "openai/gpt-4o",
      "name": "GPT-4o",
      "vendor": "OpenAI",
      "apiKey": "sk-xxxxxx",
      "url": "https://api.openai.com/v1/chat/completions",
      "maxInputTokens": 128000,
      "maxOutputTokens": 4096
    }
  ]
}
```

## 📋 支持的模型

### OpenAI (GPT)
- GPT-4o, GPT-4 Turbo, GPT-3.5 Turbo
- 端点: `https://api.openai.com/v1`

### Anthropic (Claude)
- Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku
- 端点: `https://api.anthropic.com/v1/messages`

### Google (Gemini)
- Gemini 1.5 Pro, Gemini 1.5 Flash
- 端点: `https://generativelanguage.googleapis.com/v1`

### 自定义提供商
- SiliconFlow: `https://api.siliconflow.cn/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- 任何兼容 OpenAI API 的服务

## 📁 文件结构

```
international-ai-deploy-plugin/
├── plugin.json                 # 插件清单
├── package.json               # NPM 包文件
├── README.md                   # 本文件
├── CHANGELOG.md               # 版本历史
├── LICENSE                    # MIT 许可证
├── src/                       # 源代码
│   └── extension.ts          # 主扩展入口
├── templates/                 # 用户模板
│   ├── openai.json           # OpenAI 配置模板
│   ├── anthropic.json        # Anthropic 配置模板
│   ├── google.json           # Google 配置模板
│   └── custom.md             # 自定义提供商指南
└── .gitignore               # Git 忽略文件
```

## 🛠️ 开发

### 前置要求
- Node.js >= 18.0.0
- CodeBuddy IDE
- TypeScript >= 5.0.0

### 从源码构建
```bash
# 克隆仓库
git clone https://github.com/你的用户名/international-ai-deploy-plugin.git

# 安装依赖
npm install

# 构建插件
npm run build
```

## 📝 许可证

本项目基于 MIT 许可证 - 请查看 [LICENSE](LICENSE) 文件了解更多详情。

## 🐛 问题反馈

发现 bug 或有功能建议？请 [提交 issue](https://github.com/你的用户名/international-ai-deploy-plugin/issues)。

---

**为 CodeBuddy 社区 ❤️ 而制作**
