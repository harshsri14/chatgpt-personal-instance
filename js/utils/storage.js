// LocalStorage Management
window.StorageManager = {
    // Save API Key
    saveApiKey(apiKey) {
        localStorage.setItem(window.STORAGE_KEYS.API_KEY, apiKey);
    },

    // Get API Key
    getApiKey() {
        return localStorage.getItem(window.STORAGE_KEYS.API_KEY) || '';
    },

    // Save Chats
    saveChats(chats) {
        localStorage.setItem(window.STORAGE_KEYS.CHATS, JSON.stringify(chats));
    },

    // Load Chats
    loadChats() {
        const stored = localStorage.getItem(window.STORAGE_KEYS.CHATS);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error parsing chats:', e);
                return [];
            }
        }
        return [];
    },

    // Save Settings
    saveSettings(settings) {
        localStorage.setItem(window.STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    },

    // Load Settings
    loadSettings() {
        const stored = localStorage.getItem(window.STORAGE_KEYS.SETTINGS);
        if (stored) {
            try {
                return { ...window.DEFAULT_SETTINGS, ...JSON.parse(stored) };
            } catch (e) {
                console.error('Error parsing settings:', e);
                return window.DEFAULT_SETTINGS;
            }
        }
        return window.DEFAULT_SETTINGS;
    },

    // Dark Mode
    saveDarkMode(enabled) {
        localStorage.setItem(window.STORAGE_KEYS.DARK_MODE, enabled.toString());
    },

    loadDarkMode() {
        const stored = localStorage.getItem(window.STORAGE_KEYS.DARK_MODE);
        return stored === 'true';
    },

    // Current Chat ID
    saveCurrentChatId(chatId) {
        localStorage.setItem(window.STORAGE_KEYS.CURRENT_CHAT_ID, chatId);
    },

    getCurrentChatId() {
        return localStorage.getItem(window.STORAGE_KEYS.CURRENT_CHAT_ID);
    },
};

console.log('✓ Storage Manager loaded');
