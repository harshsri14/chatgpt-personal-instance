// Main App Component
const ChatApp = () => {
    const {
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
        isMobile,
        systemPrompt, setSystemPrompt,
        reasoningEffort, setReasoningEffort,
        verbosity, setVerbosity,
    } = useChat();

    const messagesEndRef = React.useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    React.useEffect(scrollToBottom, [chats, currentChatId]);

    const getCurrentChat = () => {
        return chats.find(c => c.id === currentChatId);
    };

    const toggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        document.body.classList.toggle('dark', newMode);
        window.StorageManager.saveDarkMode(newMode);
    };

    const newChat = () => {
        const chat = {
            id: window.Helpers.generateId(),
            title: 'New Chat',
            messages: [],
            createdAt: new Date().toISOString(),
        };
        setChats([chat, ...chats]);
        setCurrentChatId(chat.id);
        setInput('');
        setAttachedFiles([]);
    };

    const deleteChat = (chatId) => {
        const filtered = chats.filter(c => c.id !== chatId);
        setChats(filtered);
        if (currentChatId === chatId && filtered.length > 0) {
            setCurrentChatId(filtered[0].id);
        } else if (filtered.length === 0) {
            newChat();
        }
    };

    const exportChat = (chatId) => {
        const chat = chats.find(c => c.id === chatId);
        if (!chat) return;
        
        const content = chat.messages
            .map(m => `${m.role.toUpperCase()}: ${m.content}`)
            .join('\n\n');
        
        window.Helpers.downloadFile(content, `chat-${chat.title}-${Date.now()}.txt`);
    };

    const sendMessage = async () => {
        if ((!input.trim() && attachedFiles.length === 0) || isLoading) return;
        
        if (!apiKey) {
            alert('Please enter your OpenAI API key in settings');
            setShowSettings(true);
            return;
        }

        const userMessage = {
            role: 'user',
            content: input,
            files: [...attachedFiles],
            timestamp: new Date().toLocaleString(),
        };

        const updatedChats = chats.map(chat => {
            if (chat.id === currentChatId) {
                const newMessages = [...chat.messages, userMessage];
                const newTitle = chat.messages.length === 0 
                    ? window.Formatters.truncate(input, 30) 
                    : chat.title;
                return { ...chat, messages: newMessages, title: newTitle };
            }
            return chat;
        });

        setChats(updatedChats);
        setInput('');
        setAttachedFiles([]);
        setIsLoading(true);

        try {
            const currentChat = updatedChats.find(c => c.id === currentChatId);
            const apiMessages = [
                {
                    role: 'system',
                    content: systemPrompt,
                },
                ...currentChat.messages.map(msg => ({
                    role: msg.role,
                    content: msg.content,
                })),
            ];

            const settings = {
                temperature,
                maxTokens,
                maxCompletionTokens,
                reasoningEffort,
                verbosity,
            };

            let assistantContent = '';
            const modelConfig = window.getModelById(selectedModel);

            if (modelConfig.supportsStreaming && !modelConfig.useNewAPI) {
                // Streaming for legacy models
                const tempMessage = {
                    role: 'assistant',
                    content: '',
                    timestamp: new Date().toLocaleString(),
                };

                setChats(prevChats => prevChats.map(chat => {
                    if (chat.id === currentChatId) {
                        return { ...chat, messages: [...chat.messages, tempMessage] };
                    }
                    return chat;
                }));

                assistantContent = await window.OpenAI.sendMessage(
                    apiKey,
                    selectedModel,
                    apiMessages,
                    settings,
                    (chunk) => {
                        setChats(prevChats => prevChats.map(chat => {
                            if (chat.id === currentChatId) {
                                const msgs = [...chat.messages];
                                const lastMsg = msgs[msgs.length - 1];
                                if (lastMsg.role === 'assistant') {
                                    lastMsg.content += chunk;
                                }
                                return { ...chat, messages: msgs };
                            }
                            return chat;
                        }));
                    }
                );
            } else {
                // Non-streaming
                assistantContent = await window.OpenAI.sendMessage(
                    apiKey,
                    selectedModel,
                    apiMessages,
                    settings
                );

                const assistantMessage = {
                    role: 'assistant',
                    content: assistantContent,
                    timestamp: new Date().toLocaleString(),
                };

                setChats(prevChats => prevChats.map(chat => {
                    if (chat.id === currentChatId) {
                        return { ...chat, messages: [...chat.messages, assistantMessage] };
                    }
                    return chat;
                }));
            }

        } catch (error) {
            console.error('Error sending message:', error);
            alert(`Error: ${error.message}`);
            
            // Remove last user message on error
            setChats(prevChats => prevChats.map(chat => {
                if (chat.id === currentChatId) {
                    return { ...chat, messages: chat.messages.slice(0, -1) };
                }
                return chat;
            }));
        } finally {
            setIsLoading(false);
        }
    };

    const currentChat = getCurrentChat();

    return (
        <div className="flex h-screen">
            <Sidebar
                chats={chats}
                currentChatId={currentChatId}
                onSelectChat={setCurrentChatId}
                onNewChat={newChat}
                onDeleteChat={deleteChat}
                onExportChat={exportChat}
                showSidebar={showSidebar}
                onToggleSidebar={() => setShowSidebar(!showSidebar)}
                darkMode={darkMode}  // ✅ Add this line
            />


            {!showSidebar && (
                <button
                    onClick={() => setShowSidebar(true)}
                    className="fixed left-4 top-4 z-50 p-2 bg-white border border-gray-300 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
                    title="Show sidebar"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 3h18v18H3V3z"/>
                        <path d="M10 3v18"/>
                        <path d="M6 8l4 4-4 4"/>
                    </svg>
                </button>
            )}

            
            <div className="flex-1 flex flex-col">
                <Header
                    darkMode={darkMode}
                    toggleDarkMode={toggleDarkMode}
                    toggleSidebar={() => setShowSidebar(!showSidebar)}
                    onSettingsClick={() => setShowSettings(true)}
                    selectedModel={selectedModel}
                    isMobile={isMobile}
                />
                
                <div className="flex-1 overflow-y-auto">
                    {currentChat?.messages.map((message, index) => (
                        <ChatMessage
                            key={index}
                            message={message}
                            onCopy={(content) => {
                                window.Helpers.copyToClipboard(content);
                                alert('Copied to clipboard!');
                            }}
                        />
                    ))}
                    {isLoading && (
                        <div className="p-4 text-center text-gray-500">
                            <div className="loading-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                
                <ChatInput
                    input={input}
                    setInput={setInput}
                    attachedFiles={attachedFiles}
                    setAttachedFiles={setAttachedFiles}
                    onSend={sendMessage}
                    isLoading={isLoading}
                />
            </div>
            
            <Settings
                show={showSettings}
                onClose={() => setShowSettings(false)}
                apiKey={apiKey}
                setApiKey={setApiKey}
                selectedModel={selectedModel}
                setSelectedModel={setSelectedModel}
                temperature={temperature}
                setTemperature={setTemperature}
                maxTokens={maxTokens}
                setMaxTokens={setMaxTokens}
                maxCompletionTokens={maxCompletionTokens}
                setMaxCompletionTokens={setMaxCompletionTokens}
                systemPrompt={systemPrompt}
                setSystemPrompt={setSystemPrompt}
                reasoningEffort={reasoningEffort}
                setReasoningEffort={setReasoningEffort}
                verbosity={verbosity}
                setVerbosity={setVerbosity}
            />
        </div>
    );
};

ReactDOM.render(<ChatApp />, document.getElementById('root'));
console.log('✓ App loaded successfully');
