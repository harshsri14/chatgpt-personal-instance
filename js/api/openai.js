// Main API Orchestrator
window.OpenAI = {
    async sendMessage(apiKey, model, messages, settings, onChunk = null) {
        if (!apiKey) {
            throw new Error('API key is required');
        }

        const modelConfig = window.getModelById(model);
        
        console.log('=== API Request Debug ===');
        console.log('Model:', model);
        console.log('Use New API:', modelConfig.useNewAPI);
        console.log('Messages count:', messages.length);

        try {
            // Route to appropriate API based on model
            if (modelConfig.useNewAPI) {
                // GPT-5 family - no streaming support
                if (onChunk) {
                    console.warn('Streaming not supported for GPT-5 models');
                }
                return await window.NewAPI.sendMessage(apiKey, model, messages, settings);
            } else {
                // Legacy models - streaming supported
                return await window.LegacyAPI.sendMessage(apiKey, model, messages, settings, onChunk);
            }
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },
};

console.log('✓ OpenAI orchestrator loaded');
