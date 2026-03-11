import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
    console.log('International AI Deploy plugin is now active!');

    // Register commands
    const addModelCommand = vscode.commands.registerCommand('international-ai-deploy.addModel', async () => {
        await configureAIModel('general');
    });

    const configureOpenAICommand = vscode.commands.registerCommand('international-ai-deploy.configureOpenAI', async () => {
        await configureAIModel('openai');
    });

    const configureAnthropicCommand = vscode.commands.registerCommand('international-ai-deploy.configureAnthropic', async () => {
        await configureAIModel('anthropic');
    });

    const configureGoogleCommand = vscode.commands.registerCommand('international-ai-deploy.configureGoogle', async () => {
        await configureAIModel('google');
    });

    context.subscriptions.push(addModelCommand, configureOpenAICommand, configureAnthropicCommand, configureGoogleCommand);
}

async function configureAIModel(providerType: string): Promise<void> {
    try {
        // Collect user input
        const baseurl = await vscode.window.showInputBox({
            prompt: 'Enter API Base URL',
            placeHolder: 'e.g., https://api.openai.com/v1',
            value: getDefaultBaseurl(providerType)
        });

        if (!baseurl) {
            return;
        }

        const provider = await vscode.window.showInputBox({
            prompt: 'Enter Provider Type',
            placeHolder: 'openai, anthropic, google, or custom',
            value: providerType !== 'general' ? providerType : 'openai'
        });

        if (!provider) {
            return;
        }

        const apiKey = await vscode.window.showInputBox({
            prompt: 'Enter API Key',
            placeHolder: 'Your API key here',
            password: true
        });

        if (!apiKey) {
            return;
        }

        const modelName = await vscode.window.showInputBox({
            prompt: 'Enter Model Name (optional)',
            placeHolder: 'e.g., gpt-4o, claude-3-sonnet, gemini-pro'
        });

        // Generate configuration
        const config = generateModelConfig(baseurl, provider, apiKey, modelName || getDefaultModelName(provider));

        // Save configuration
        const savePath = await getSavePath();
        if (savePath) {
            await saveConfiguration(savePath, config);
            vscode.window.showInformationMessage(`AI model configuration saved to ${savePath}`);
        }

    } catch (error) {
        vscode.window.showErrorMessage(`Failed to configure AI model: ${error}`);
    }
}

function getDefaultBaseurl(providerType: string): string {
    const defaults: Record<string, string> = {
        'openai': 'https://api.openai.com/v1',
        'anthropic': 'https://api.anthropic.com/v1/messages',
        'google': 'https://generativelanguage.googleapis.com/v1',
        'custom': 'https://api.siliconflow.cn/v1'
    };
    return defaults[providerType] || defaults['custom'];
}

function getDefaultModelName(provider: string): string {
    const defaults: Record<string, string> = {
        'openai': 'gpt-4o',
        'anthropic': 'claude-3-sonnet',
        'google': 'gemini-1.5-pro',
        'custom': 'custom-model'
    };
    return defaults[provider] || 'custom-model';
}

function generateModelConfig(baseurl: string, provider: string, apiKey: string, modelName: string): any {
    // Clean baseurl
    const cleanBaseurl = baseurl.endsWith('/') ? baseurl.slice(0, -1) : baseurl;
    
    const modelId = `${provider}/${modelName}`.toLowerCase().replace(/\s+/g, '-');
    
    const config = {
        models: [{
            id: modelId,
            name: modelName,
            vendor: provider.charAt(0).toUpperCase() + provider.slice(1),
            apiKey: apiKey,
            url: `${cleanBaseurl}/chat/completions`,
            maxInputTokens: getMaxInputTokens(provider),
            maxOutputTokens: 4096,
            supportsToolCall: provider !== 'anthropic' // Anthropic may have different tool calling
        }]
    };

    return config;
}

function getMaxInputTokens(provider: string): number {
    const tokenLimits: Record<string, number> = {
        'openai': 128000,
        'anthropic': 200000,
        'google': 1000000,
        'custom': 128000
    };
    return tokenLimits[provider] || 128000;
}

async function getSavePath(): Promise<string | undefined> {
    const options = [
        'Project Root (.codebuddy/models.json)',
        'User Config Directory',
        'Custom Location'
    ];

    const choice = await vscode.window.showQuickPick(options, {
        placeHolder: 'Select where to save the configuration'
    });

    if (!choice) {
        return undefined;
    }

    switch (choice) {
        case options[0]:
            // Project root
            if (vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0) {
                const workspacePath = vscode.workspace.workspaceFolders[0].uri.fsPath;
                const codebuddyDir = path.join(workspacePath, '.codebuddy');
                if (!fs.existsSync(codebuddyDir)) {
                    fs.mkdirSync(codebuddyDir, { recursive: true });
                }
                return path.join(codebuddyDir, 'models.json');
            }
            break;
            
        case options[1]:
            // User config directory
            const userConfigDir = process.env.APPDATA || process.env.HOME || '';
            const codebuddyConfigDir = path.join(userConfigDir, '.config', 'codebuddy');
            if (!fs.existsSync(codebuddyConfigDir)) {
                fs.mkdirSync(codebuddyConfigDir, { recursive: true });
            }
            return path.join(codebuddyConfigDir, 'models.json');
            
        case options[2]:
            // Custom location
            const uri = await vscode.window.showSaveDialog({
                filters: { 'JSON': ['json'] },
                defaultUri: vscode.Uri.file('models.json')
            });
            if (uri) {
                return uri.fsPath;
            }
            break;
    }

    return undefined;
}

async function saveConfiguration(savePath: string, config: any): Promise<void> {
    try {
        // Read existing config if it exists
        let existingConfig = { models: [] };
        if (fs.existsSync(savePath)) {
            const existingContent = fs.readFileSync(savePath, 'utf8');
            try {
                existingConfig = JSON.parse(existingContent);
                if (!existingConfig.models || !Array.isArray(existingConfig.models)) {
                    existingConfig.models = [];
                }
            } catch (error) {
                // Invalid JSON, start fresh
                existingConfig = { models: [] };
            }
        }

        // Add new model to existing config
        const newModels = [...existingConfig.models, ...config.models];
        const finalConfig = { models: newModels };

        // Save to file
        fs.writeFileSync(savePath, JSON.stringify(finalConfig, null, 2), 'utf8');

    } catch (error) {
        throw new Error(`Failed to save configuration: ${error}`);
    }
}

export function deactivate() {
    // Cleanup if needed
}