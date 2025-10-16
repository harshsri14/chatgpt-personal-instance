// Settings Component
const Settings = ({ 
    show, 
    onClose, 
    apiKey, 
    setApiKey, 
    selectedModel, 
    setSelectedModel, 
    temperature, 
    setTemperature, 
    maxTokens, 
    setMaxTokens,
    maxCompletionTokens,
    setMaxCompletionTokens,
    systemPrompt, 
    setSystemPrompt,
    reasoningEffort,
    setReasoningEffort,
    verbosity,
    setVerbosity
}) => {
    if (!show) return null;

    const currentModel = window.getModelById(selectedModel);
    const isGPT5 = currentModel.useNewAPI;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Settings</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                            <Icons.X />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {/* API Key */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                OpenAI API Key
                            </label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder="sk-..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                        </div>

                        {/* Model Selection */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Model
                            </label>
                            <select
                                value={selectedModel}
                                onChange={(e) => setSelectedModel(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            >
                                {window.MODELS.map(model => (
                                    <option key={model.id} value={model.id}>
                                        {model.name} - {model.description}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* GPT-5 Specific Settings */}
                        {isGPT5 ? (
                            <>
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Max Completion Tokens: {maxCompletionTokens}
                                    </label>
                                    <input
                                        type="range"
                                        min="100"
                                        max="4000"
                                        step="100"
                                        value={maxCompletionTokens}
                                        onChange={(e) => setMaxCompletionTokens(Number(e.target.value))}
                                        className="w-full"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Reasoning Effort
                                    </label>
                                    <select
                                        value={reasoningEffort}
                                        onChange={(e) => setReasoningEffort(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>


                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Verbosity
                                    </label>
                                    <select
                                        value={verbosity}
                                        onChange={(e) => setVerbosity(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                    >
                                        <option value="low">Low</option>        {/* Changed from Concise */}
                                        <option value="medium">Medium</option>  {/* Changed from Normal */}
                                        <option value="high">High</option>      {/* Changed from Verbose */}
                                    </select>
                                </div>

                            </>
                        ) : (
                            <>
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Temperature: {temperature}
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="2"
                                        step="0.1"
                                        value={temperature}
                                        onChange={(e) => setTemperature(Number(e.target.value))}
                                        className="w-full"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Max Tokens: {maxTokens}
                                    </label>
                                    <input
                                        type="range"
                                        min="100"
                                        max="4000"
                                        step="100"
                                        value={maxTokens}
                                        onChange={(e) => setMaxTokens(Number(e.target.value))}
                                        className="w-full"
                                    />
                                </div>
                            </>
                        )}

                        {/* System Prompt */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                System Prompt
                            </label>
                            <textarea
                                value={systemPrompt}
                                onChange={(e) => setSystemPrompt(e.target.value)}
                                rows="3"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                        </div>

                        {/* Info */}
                        <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="text-sm text-blue-800">
                                {isGPT5 
                                    ? '⚠️ GPT-5 models do not support streaming or temperature settings.'
                                    : 'ℹ️ This model supports streaming and temperature control.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

console.log('✓ Settings component loaded');
