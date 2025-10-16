// Chat Input Component
const ChatInput = ({ 
    input, 
    setInput, 
    attachedFiles, 
    setAttachedFiles, 
    onSend, 
    isLoading 
}) => {
    const textareaRef = React.useRef(null);
    const fileInputRef = React.useRef(null);  // ✅ Add ref for file input

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);
        
        if (files.length === 0) return;
        
        console.log('Files selected:', files.length);
        
        const filePromises = files.map(async (file) => {
            try {
                const content = await window.Helpers.readFileAsBase64(file);
                return {
                    name: file.name,
                    type: file.type,
                    content: content,
                };
            } catch (error) {
                console.error('Error reading file:', file.name, error);
                return null;
            }
        });
        
        const processedFiles = await Promise.all(filePromises);
        const validFiles = processedFiles.filter(f => f !== null);
        
        setAttachedFiles([...attachedFiles, ...validFiles]);
        
        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const removeFile = (index) => {
        setAttachedFiles(attachedFiles.filter((_, i) => i !== index));
    };

    const handleInput = (e) => {
        setInput(e.target.value);
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    };

    // ✅ Handle button click to trigger file input
    const handleAttachClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    return (
        <div className="border-t border-gray-200 bg-white p-4">
            <div className="max-w-3xl mx-auto">
                {attachedFiles.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-2">
                        {attachedFiles.map((file, index) => (
                            <div key={index} className="file-preview relative">
                                {file.type.startsWith('image/') && (
                                    <img src={file.content} alt={file.name} className="max-w-20 max-h-20" />
                                )}
                                <span className="text-sm truncate max-w-32">{file.name}</span>
                                <button
                                    onClick={() => removeFile(index)}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <div className="flex items-end gap-2">
                    {/* ✅ Hidden file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                    />
                    {/* ✅ Visible button that triggers file selection */}
                    <button
                        onClick={handleAttachClick}
                        className="cursor-pointer p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Attach files"
                        disabled={isLoading}
                    >
                        <Icons.Paperclip />
                    </button>
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message..."
                        className="flex-1 chat-input border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 resize-none"
                        rows="1"
                        disabled={isLoading}
                    />
                    <button
                        onClick={onSend}
                        disabled={isLoading || (!input.trim() && attachedFiles.length === 0)}
                        className="p-3 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        <Icons.Send />
                    </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                    ChatGPT can make mistakes. Check important info.
                </p>
            </div>
        </div>
    );
};

console.log('✓ ChatInput component loaded (with fixed file attachment)');
