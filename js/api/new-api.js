// New API Handler (GPT-5, GPT-5-mini, GPT-5-nano)
window.NewAPI = {
    async sendMessage(apiKey, model, messages, settings) {
        const { maxCompletionTokens, reasoningEffort, verbosity } = settings;
        const modelConfig = window.getModelById(model);

        // Convert messages array to input format
        const inputMessages = messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }));

        const requestBody = {
            model: model,
            input: inputMessages,
            max_output_tokens: maxCompletionTokens || 2000,
            reasoning: {
                effort: reasoningEffort || window.REASONING_EFFORT.MEDIUM,
            },
            text: {
                verbosity: verbosity || window.VERBOSITY.MEDIUM,
            },
        };

        console.log('New API Request:', requestBody);

        const response = await fetch(window.API_CONFIG.NEW_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error Response:', errorText);
            let errorData;
            try {
                errorData = JSON.parse(errorText);
            } catch (e) {
                errorData = { error: { message: errorText } };
            }
            throw new Error(errorData.error?.message || `API Error: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('New API Response:', data);

        // ✅ CORRECT PARSING based on actual API response
        // The output array contains multiple items: reasoning object(s) and message object(s)
        // We need to find the item with type="message"
        if (!data.output || !Array.isArray(data.output)) {
            console.error('Missing output array:', data);
            throw new Error('Invalid response structure - missing output array');
        }

        // Find the message object (not the reasoning object)
        const messageObj = data.output.find(item => item.type === 'message');
        
        if (!messageObj) {
            console.error('No message object found in output:', data.output);
            throw new Error('Invalid response structure - no message in output');
        }

        // Extract text from the message content
        if (!messageObj.content || !Array.isArray(messageObj.content) || messageObj.content.length === 0) {
            console.error('Invalid message content:', messageObj);
            throw new Error('Invalid response structure - missing content in message');
        }

        // Find the output_text item in content array
        const textContent = messageObj.content.find(item => item.type === 'output_text');
        
        if (!textContent || !textContent.text) {
            console.error('No output_text found in content:', messageObj.content);
            throw new Error('Invalid response structure - missing text in content');
        }

        console.log('✓ Successfully extracted response text');
        return textContent.text;
    },
};

console.log('✓ New API loaded (FINAL working version)');
