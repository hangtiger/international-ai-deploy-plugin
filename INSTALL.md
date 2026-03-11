# 快速安装指南

## 安装命令

### 方法1：通过 GitHub URL 安装（推荐）

```bash
/plugin install https://github.com/你的GitHub用户名/international-ai-deploy-plugin
```

### 方法2：通过 GitHub 仓库名安装

```bash
/plugin install 你的GitHub用户名/international-ai-deploy-plugin
```

## 使用方法

安装完成后，在 CodeBuddy 中使用以下命令：

### 配置 OpenAI
```
/ai deploy configure-openAI
```

### 配置 Anthropic (Claude)
```
/ai deploy configure-claude
```

### 配置 Google (Gemini)
```
/ai deploy configure-gemini
```

### 添加自定义 AI 服务
```
/ai deploy add-model
```

## 验证安装

```bash
# 查看已安装的插件
/plugin list

# 应该显示：international-ai-deploy (1.0.0)
```

## 故障排除

### 安装失败
- 确保 CodeBuddy CLI 已正确安装
- 检查网络连接
- 确认 GitHub 仓库地址正确

### 插件不工作
- 重启 CodeBuddy
- 检查插件是否已正确激活

## 获取帮助

如有问题，请访问：
- GitHub Issues: https://github.com/你的用户名/international-ai-deploy-plugin/issues
