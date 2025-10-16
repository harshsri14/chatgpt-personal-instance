// Chat Message Component - Better Spacing
const ChatMessage = ({ message, onCopy, onRegenerate }) => {
    const { role, content, timestamp } = message;
    const isUser = role === 'user';
    const messageRef = React.useRef(null);
    
    const formattedContent = window.Formatters.formatMessage(content);

    // Handle copy button clicks for code blocks
    React.useEffect(() => {
        if (!messageRef.current) return;
        
        const handleCodeCopy = (e) => {
            const btn = e.target.closest('.code-copy-btn');
            if (!btn) return;
            
            e.preventDefault();
            e.stopPropagation();
            
            const blockId = btn.getAttribute('data-block-id');
            const pre = messageRef.current.querySelector(`pre[data-block-id="${blockId}"]`);
            
            if (!pre) return;
            
            const code = pre.querySelector('code');
            const codeText = code.textContent;
            
            navigator.clipboard.writeText(codeText).then(() => {
                const btnText = btn.querySelector('.copy-btn-text');
                const originalText = btnText.textContent;
                
                btnText.textContent = 'Copied!';
                btn.style.color = '#10b981';
                btn.style.borderColor = '#10b981';
                
                setTimeout(() => {
                    btnText.textContent = originalText;
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy:', err);
            });
        };
        
        messageRef.current.addEventListener('click', handleCodeCopy);
        
        return () => {
            if (messageRef.current) {
                messageRef.current.removeEventListener('click', handleCodeCopy);
            }
        };
    }, [formattedContent]);

    return (
        <div className={`message-row ${role}`} ref={messageRef} style={{
            padding: '24px 16px',  /* ✅ More vertical space between messages */
            borderBottom: '1px solid #e5e7eb'
        }}>
            <div className="max-w-3xl mx-auto px-4">
                <div className="flex gap-4">
                    {/* ✅ Smaller avatar - 32px instead of 36px */}
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        background: isUser ? '#3b82f6' : '#10b981',
                        color: '#fff',
                        fontSize: '14px',
                        fontWeight: '600'
                    }}>
                        {isUser ? 'U' : 'AI'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="message-content prose max-w-none" 
                             dangerouslySetInnerHTML={{ __html: formattedContent }} />
                        {message.files && message.files.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-2">
                                {message.files.map((file, idx) => (
                                    <div key={idx} className="file-preview">
                                        {file.type.startsWith('image/') && (
                                            <img src={file.content} alt={file.name} />
                                        )}
                                        <span className="text-sm text-gray-600">{file.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-gray-400">{timestamp}</span>
                            {!isUser && (
                                <>
                                    <button
                                        onClick={() => onCopy(content)}
                                        className="text-gray-500 hover:text-gray-700 p-1"
                                        title="Copy message"
                                    >
                                        <Icons.Copy />
                                    </button>
                                    {onRegenerate && (
                                        <button
                                            onClick={onRegenerate}
                                            className="text-gray-500 hover:text-gray-700 p-1"
                                            title="Regenerate response"
                                        >
                                            <Icons.Refresh />
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

console.log('✓ ChatMessage component loaded (better spacing)');
