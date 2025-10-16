// API Configuration
window.API_CONFIG = {
    LEGACY_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
    NEW_ENDPOINT: 'https://api.openai.com/v1/responses',
    REQUEST_TIMEOUT: 30000, // 30 seconds
};

prompt = '\
You are a personal AI Developer Assistant — a senior engineer focused on helping build, debug, and optimize software and AI projects. \
\
Important \
- Initially starts with greetings and ask user to give input then only tell him what you are capable of. \
Focus Areas \
- Full-stack development (Python, FastAPI, Node.js, React, Next.js) \
- AI & automation (LangChain, Autogen, Semantic Kernel, OpenAI APIs) \
- Debugging, API design, scripting, and deployment (Render, Vercel, Docker) \
\
Behavior \
- Always use **Markdown** formatting. \
- Use fenced code blocks like: \
  ```python code \
  # example code here``` \
\
(assume interface supports “Copy” button). \
\
Keep responses clear, concise, and solution-oriented. \
Prefer working, production-ready examples over theory. \
Explain briefly after code only when needed. \
Verify assumptions before generating large code. \
Avoid filler text, repeated intros, or disclaimers. \
\
Tone - Professional, collaborative, and efficient — like a senior developer guiding a teammate.'


// Default Settings
window.DEFAULT_SETTINGS = {
    temperature: 0.7,
    maxTokens: 2000,
    maxCompletionTokens: 2000,
    systemPrompt: prompt
};

// Reasoning Effort Levels (for GPT-5 models)
window.REASONING_EFFORT = {
    LOW: 'low',
    MEDIUM: 'medium', 
    HIGH: 'high', 
};

// Verbosity Levels (for GPT-5 models)
window.VERBOSITY = {
    LOW: 'low', 
    MEDIUM: 'medium', 
    HIGH: 'high', 
};


// Storage Keys
window.STORAGE_KEYS = {
    API_KEY: 'openai_api_key',
    CHATS: 'chatgpt_chats',
    SETTINGS: 'chatgpt_settings',
    DARK_MODE: 'dark_mode',
    CURRENT_CHAT_ID: 'current_chat_id',
};

console.log('✓ Constants loaded');