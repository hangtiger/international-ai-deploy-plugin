# Custom Provider Configuration Guide

## Overview
This guide helps you configure custom AI model providers that are compatible with OpenAI's API format.

## Supported Custom Providers

### 1. SiliconFlow (硅基流动)
- **Base URL**: `https://api.siliconflow.cn/v1`
- **Models**: Supports various open-source models and proprietary models
- **Documentation**: https://siliconflow.cn/docs

### 2. OpenRouter
- **Base URL**: `https://openrouter.ai/api/v1`
- **Models**: Gateway to multiple AI models from different providers
- **Documentation**: https://openrouter.ai/docs

### 3. Any OpenAI-Compatible Service
If the service provides an OpenAI-compatible API endpoint, you can use it with this plugin.

## Configuration Steps

### Step 1: Obtain API Key
1. Sign up for the service
2. Generate an API key from your account dashboard
3. Copy the API key

### Step 2: Get Base URL
Check the service's documentation for their API endpoint URL.

### Step 3: Identify Model Name
Find the model identifier from the service's model list.

### Step 4: Configure in Plugin
Use the plugin's "Add AI Model" command and provide:
- Base URL: The service's API endpoint
- Provider: `custom`
- API Key: Your service API key
- Model Name: The model identifier

## Example Configuration

### SiliconFlow Example
```json
{
  "models": [
    {
      "id": "custom/claude-3-sonnet",
      "name": "Claude 3 Sonnet (via SiliconFlow)",
      "vendor": "Anthropic",
      "apiKey": "sk-siliconflow-xxxxxxxx",
      "url": "https://api.siliconflow.cn/v1/chat/completions",
      "maxInputTokens": 200000,
      "maxOutputTokens": 4096,
      "supportsToolCall": true
    }
  ]
}
```

### OpenRouter Example
```json
{
  "models": [
    {
      "id": "custom/gpt-4o",
      "name": "GPT-4o (via OpenRouter)",
      "vendor": "OpenAI",
      "apiKey": "sk-or-xxxxxxxx",
      "url": "https://openrouter.ai/api/v1/chat/completions",
      "maxInputTokens": 128000,
      "maxOutputTokens": 4096,
      "supportsToolCall": true
    }
  ]
}
```

## Troubleshooting

### Common Issues

1. **Connection Failed**
   - Check your internet connection
   - Verify the base URL is correct
   - Ensure the service is not blocked by firewall

2. **Authentication Error**
   - Verify API key is correct
   - Check if API key has expired
   - Ensure API key has necessary permissions

3. **Model Not Found**
   - Verify model name is correct
   - Check if model is available in your region
   - Ensure you have access to the model

## Best Practices

1. **Security**
   - Never commit API keys to version control
   - Use environment variables for sensitive data
   - Rotate API keys regularly

2. **Performance**
   - Choose the closest server location
   - Monitor usage limits
   - Implement retry logic for transient failures

3. **Cost Management**
   - Set usage limits
   - Monitor billing dashboard
   - Use cost-effective models for different tasks

## Support
For issues specific to custom providers, contact:
- The provider's support team
- Check provider documentation
- Join community forums