// Model Configuration
window.MODELS = [
    // GPT-5 Family (New API)
    {
        id: 'gpt-5',
        name: 'GPT-5',
        description: 'Most capable model with advanced reasoning',
        useNewAPI: true,
        supportsStreaming: false,
        useCompletionTokens: true,
        maxContextTokens: 128000,
        requiresReasoning: true,
        requiresVerbosity: true,
    },
    {
        id: 'gpt-5-mini',
        name: 'GPT-5 Mini',
        description: 'Faster, cost-effective with smaller context',
        useNewAPI: true,
        supportsStreaming: false,
        useCompletionTokens: true,
        maxContextTokens: 64000,
        requiresReasoning: true,
        requiresVerbosity: true,
    },
    {
        id: 'gpt-5-nano',
        name: 'GPT-5 Nano',
        description: 'Ultra-fast, minimal context, cheapest option',
        useNewAPI: true,
        supportsStreaming: false,
        useCompletionTokens: true,
        maxContextTokens: 16000,
        requiresReasoning: true,
        requiresVerbosity: true,
    },

    // Legacy Models (Old API)
    {
        id: 'gpt-4o',
        name: 'GPT-4o',
        description: 'Fast and capable multimodal model',
        useNewAPI: false,
        supportsStreaming: true,
        useCompletionTokens: false,
        maxContextTokens: 128000,
        requiresReasoning: false,
        requiresVerbosity: false,
    },
    {
        id: 'gpt-4-turbo',
        name: 'GPT-4 Turbo',
        description: 'Most capable GPT-4 model',
        useNewAPI: false,
        supportsStreaming: true,
        useCompletionTokens: false,
        maxContextTokens: 128000,
        requiresReasoning: false,
        requiresVerbosity: false,
    },
    {
        id: 'gpt-4',
        name: 'GPT-4',
        description: 'Standard GPT-4 model',
        useNewAPI: false,
        supportsStreaming: true,
        useCompletionTokens: false,
        maxContextTokens: 8192,
        requiresReasoning: false,
        requiresVerbosity: false,
    },
    {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        description: 'Fast and efficient for simpler tasks',
        useNewAPI: false,
        supportsStreaming: true,
        useCompletionTokens: false,
        maxContextTokens: 16385,
        requiresReasoning: false,
        requiresVerbosity: false,
    },
];

// Helper function to get model by ID
window.getModelById = (modelId) => {
    return window.MODELS.find(m => m.id === modelId) || window.MODELS[3]; // Default to GPT-4o
};

console.log('✓ Models loaded:', window.MODELS.length, 'models');