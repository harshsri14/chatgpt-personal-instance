// Header Component - Centered Title
const Header = ({ 
    darkMode, 
    toggleDarkMode, 
    toggleSidebar, 
    onSettingsClick, 
    selectedModel,
    showSidebar,
    isMobile 
}) => {
    return (
        <div style={{
            borderBottom: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
            background: darkMode ? '#111827' : 'white',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            height: '56px',
            position: 'relative'
        }}>
            {/* Left Section - Menu Button (when sidebar hidden) */}
            <div style={{ display: 'flex', alignItems: 'center', width: '100px' }}>
                {!showSidebar && (
                    <button
                        onClick={toggleSidebar}
                        style={{
                            width: '36px',
                            height: '36px',
                            padding: 0,
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: darkMode ? '#d1d5db' : '#374151'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = darkMode ? '#1f2937' : '#f3f4f6'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        title="Show sidebar"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                )}
            </div>

            {/* Center Section - ChatGPT Logo & Title */}
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)'
            }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    color: 'white',
                    fontSize: '16px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    flexShrink: 0
                }}>
                    C
                </div>
                <div>
                    <h1 style={{ 
                        fontSize: '16px', 
                        fontWeight: '700',
                        color: darkMode ? '#f3f4f6' : '#111827',
                        margin: 0,
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap'
                    }}>
                        ChatGPT
                    </h1>
                    <p style={{ 
                        fontSize: '12px',
                        color: darkMode ? '#9ca3af' : '#6b7280',
                        margin: '2px 0 0 0',
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap'
                    }}>
                        Personal Instance
                    </p>
                </div>
            </div>

            {/* Right Section - Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100px', justifyContent: 'flex-end' }}>
                <button
                    onClick={toggleDarkMode}
                    style={{
                        width: '36px',
                        height: '36px',
                        padding: 0,
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: darkMode ? '#d1d5db' : '#374151'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = darkMode ? '#1f2937' : '#f3f4f6'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    title={darkMode ? 'Light mode' : 'Dark mode'}
                >
                    {darkMode ? <Icons.Sun /> : <Icons.Moon />}
                </button>
                
                <button
                    onClick={onSettingsClick}
                    style={{
                        width: '36px',
                        height: '36px',
                        padding: 0,
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: darkMode ? '#d1d5db' : '#374151'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = darkMode ? '#1f2937' : '#f3f4f6'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    title="Settings"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" y1="21" x2="4" y2="14"></line>
                        <line x1="4" y1="10" x2="4" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12" y2="3"></line>
                        <line x1="20" y1="21" x2="20" y2="16"></line>
                        <line x1="20" y1="12" x2="20" y2="3"></line>
                        <line x1="1" y1="14" x2="7" y2="14"></line>
                        <line x1="9" y1="8" x2="15" y2="8"></line>
                        <line x1="17" y1="16" x2="23" y2="16"></line>
                    </svg>
                </button>
            </div>
        </div>
    );
};

console.log('✓ Header component loaded (centered title)');
