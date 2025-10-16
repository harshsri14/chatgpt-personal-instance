// Custom Hook for Chat State Management
const useChat = () => {
    const [chats, setChats] = React.useState([]);
    const [currentChatId, setCurrentChatId] = React.useState(null);
    const [input, setInput] = React.useState('');
    const [apiKey, setApiKey] = React.useState('');
    const [selectedModel, setSelectedModel] = React.useState('gpt-5-nano');
    const [temperature, setTemperature] = React.useState(0.7);
    const [maxTokens, setMaxTokens] = React.useState(2000);
    const [maxCompletionTokens, setMaxCompletionTokens] = React.useState(2000);
    const [isLoading, setIsLoading] = React.useState(false);
    const [showSettings, setShowSettings] = React.useState(false);
    const [showSidebar, setShowSidebar] = React.useState(true);
    const [darkMode, setDarkMode] = React.useState(false);
    const [attachedFiles, setAttachedFiles] = React.useState([]);
    const [isMobile, setIsMobile] = React.useState(false);
    const [systemPrompt, setSystemPrompt] = React.useState(window.DEFAULT_SETTINGS.systemPrompt);
    const [reasoningEffort, setReasoningEffort] = React.useState('medium');
    const [verbosity, setVerbosity] = React.useState('medium');

    // Initialize
    React.useEffect(() => {
        const loadedChats = window.StorageManager.loadChats();
        const loadedSettings = window.StorageManager.loadSettings();
        const loadedApiKey = window.StorageManager.getApiKey();
        const loadedDarkMode = window.StorageManager.loadDarkMode();

        if (loadedChats.length > 0) {
            setChats(loadedChats);
            const savedChatId = window.StorageManager.getCurrentChatId();
            setCurrentChatId(savedChatId || loadedChats[0].id);
        } else {
            const newChat = {
                id: window.Helpers.generateId(),
                title: 'New Chat',
                messages: [],
                createdAt: new Date().toISOString(),
            };
            setChats([newChat]);
            setCurrentChatId(newChat.id);
        }

        setApiKey(loadedApiKey);
        setTemperature(loadedSettings.temperature);
        setMaxTokens(loadedSettings.maxTokens);
        setSystemPrompt(loadedSettings.systemPrompt);
        setDarkMode(loadedDarkMode);
        setIsMobile(window.Helpers.isMobile());

        if (loadedDarkMode) {
            document.body.classList.add('dark');
        }
    }, []);

    // Save chats when they change
    React.useEffect(() => {
        if (chats.length > 0) {
            window.StorageManager.saveChats(chats);
        }
    }, [chats]);

    // Save current chat ID
    React.useEffect(() => {
        if (currentChatId) {
            window.StorageManager.saveCurrentChatId(currentChatId);
        }
    }, [currentChatId]);

    // Save API key
    React.useEffect(() => {
        window.StorageManager.saveApiKey(apiKey);
    }, [apiKey]);

    return {
        chats, setChats,
        currentChatId, setCurrentChatId,
        input, setInput,
        apiKey, setApiKey,
        selectedModel, setSelectedModel,
        temperature, setTemperature,
        maxTokens, setMaxTokens,
        maxCompletionTokens, setMaxCompletionTokens,
        isLoading, setIsLoading,
        showSettings, setShowSettings,
        showSidebar, setShowSidebar,
        darkMode, setDarkMode,
        attachedFiles, setAttachedFiles,
        isMobile, setIsMobile,
        systemPrompt, setSystemPrompt,
        reasoningEffort, setReasoningEffort,
        verbosity, setVerbosity,
    };
};

console.log('✓ useChat hook loaded');
