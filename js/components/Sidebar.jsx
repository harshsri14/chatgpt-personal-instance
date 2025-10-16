// Sidebar Component - COMPLETELY FIXED
const Sidebar = ({ 
    chats, 
    currentChatId, 
    onSelectChat, 
    onNewChat, 
    onDeleteChat, 
    onExportChat,
    showSidebar,
    onToggleSidebar
}) => {
    if (!showSidebar) return null;

    return (
        <div className="sidebar">
            {/* Header Section */}
            <div style={{ 
                padding: '12px 16px', 
                borderBottom: '1px solid #e5e7eb',
                backgroundColor: 'white'
            }}>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '12px'
                }}>
                    <h3 style={{ 
                        fontSize: '14px', 
                        fontWeight: '600',
                        color: '#374151',
                        margin: 0
                    }}>Chat History</h3>
                    <button
                        onClick={onToggleSidebar}
                        style={{
                            padding: '4px',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            color: '#6b7280'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#f3f4f6'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        title="Hide sidebar"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 18l-6-6 6-6"/>
                        </svg>
                    </button>
                </div>
                <button
                    onClick={onNewChat}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        background: '#000',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = '#1f2937'}
                    onMouseOut={(e) => e.currentTarget.style.background = '#000'}
                >
                    <Icons.Plus />
                    <span>New Chat</span>
                </button>
            </div>
            
            {/* Chat List Section */}
            <div style={{ 
                flex: 1, 
                overflowY: 'auto',
                padding: '8px 0'
            }}>
                {chats.length === 0 ? (
                    <div style={{ 
                        padding: '16px', 
                        textAlign: 'center',
                        fontSize: '13px',
                        color: '#9ca3af'
                    }}>
                        No chats yet
                    </div>
                ) : (
                    chats.map(chat => (
                        <div
                            key={chat.id}
                            onClick={() => onSelectChat(chat.id)}
                            style={{
                                padding: '10px 12px',
                                margin: '2px 8px',
                                cursor: 'pointer',
                                borderRadius: '6px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                background: chat.id === currentChatId ? '#f3f4f6' : 'transparent'
                            }}
                            onMouseOver={(e) => {
                                if (chat.id !== currentChatId) {
                                    e.currentTarget.style.background = '#f9fafb';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (chat.id !== currentChatId) {
                                    e.currentTarget.style.background = 'transparent';
                                }
                            }}
                        >
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ 
                                    fontSize: '13px', 
                                    fontWeight: '500',
                                    margin: 0,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    color: '#1f2937'
                                }}>
                                    {chat.title || 'New Chat'}
                                </p>
                                <p style={{ 
                                    fontSize: '11px',
                                    margin: '2px 0 0 0',
                                    color: '#6b7280'
                                }}>
                                    {chat.messages.length} message{chat.messages.length !== 1 ? 's' : ''}
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '4px', marginLeft: '8px' }}>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onExportChat(chat.id);
                                    }}
                                    style={{
                                        padding: '4px',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        borderRadius: '4px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        color: '#6b7280'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.background = '#e5e7eb'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                    title="Export chat"
                                >
                                    <Icons.Download />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm('Delete this chat?')) {
                                            onDeleteChat(chat.id);
                                        }
                                    }}
                                    style={{
                                        padding: '4px',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        borderRadius: '4px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        color: '#ef4444'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.background = '#fee2e2'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                    title="Delete chat"
                                >
                                    <Icons.Trash />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

console.log('✓ Sidebar component loaded (completely fixed with inline styles)');
