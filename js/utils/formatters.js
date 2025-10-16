// Message Formatting Utilities
window.Formatters = {
    // Format message with markdown
    formatMessage(content) {
        if (!content) return '';
        
        try {
            // Use marked.js for markdown parsing
            if (typeof marked !== 'undefined') {
                let html = marked.parse(content);
                
                // ✅ Wrap code blocks with copy button
                let codeBlockIndex = 0;
                html = html.replace(
                    /<pre><code([^>]*)>(.*?)<\/code><\/pre>/gs,
                    (match, attrs, code) => {
                        // Extract language if present
                        const langMatch = attrs.match(/class="language-(\w+)"/);
                        const language = langMatch ? langMatch[1] : '';
                        const displayLang = language || 'code';
                        
                        // Unique ID for this code block
                        const blockId = `code-${Date.now()}-${codeBlockIndex++}`;
                        
                        return `
                            <div class="code-block-wrapper">
                                <div class="code-header">
                                    <span class="code-lang">${displayLang}</span>
                                    <button class="code-copy-btn" data-block-id="${blockId}">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                        </svg>
                                        <span class="copy-btn-text">Copy</span>
                                    </button>
                                </div>
                                <pre data-block-id="${blockId}"><code${attrs}>${code}</code></pre>
                            </div>
                        `;
                    }
                );
                
                return html;
            }
            return content.replace(/\n/g, '<br>');
        } catch (e) {
            console.error('Markdown parsing error:', e);
            return content.replace(/\n/g, '<br>');
        }
    },

    // Clean code blocks
    cleanCode(code) {
        return code
            .replace(/^```[\s\S]*?\n/, '')  // remove starting ```
            .replace(/```$/, '')            // remove ending ```
            .trim();
    },

    // Format timestamp
    formatTimestamp(date) {
        if (!date) return new Date().toLocaleString();
        if (typeof date === 'string') return date;
        return date.toLocaleString();
    },

    // Truncate text
    truncate(text, maxLength = 30) {
        if (!text) return '';
        return text.length > maxLength 
            ? text.slice(0, maxLength) + '...' 
            : text;
    },

    // Extract text from message content
    extractText(content) {
        if (typeof content === 'string') return content;
        if (Array.isArray(content)) {
            return content
                .filter(item => item.type === 'text')
                .map(item => item.text)
                .join(' ');
        }
        return '';
    },
};

console.log('✓ Formatters loaded (clean code copy)');









/*
// Clean code blocks
    cleanCode(code) {
        return code
            .replace(/^```[\s\S]*?\n/, '')  // remove starting ```
            .replace(/```$/, '')            // remove ending ```
            .trim();
    },
*/