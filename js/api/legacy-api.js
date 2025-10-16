// Legacy API Handler (GPT-4, GPT-3.5-turbo, GPT-4o)
window.LegacyAPI = {
    async sendMessage(apiKey, model, messages, settings, onChunk) {
        const { temperature, maxTokens } = settings;
        const modelConfig = window.getModelById(model);

        const requestBody = {
            model: model,
            messages: messages,
            temperature: temperature,
            max_tokens: maxTokens,
            stream: modelConfig.supportsStreaming && onChunk !== null,
        };

        console.log('Legacy API Request:', {
            endpoint: window.API_CONFIG.LEGACY_ENDPOINT,
            model: model,
            streaming: requestBody.stream,
        });

        const response = await fetch(window.API_CONFIG.LEGACY_ENDPOINT, {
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

        // Handle streaming response
        if (requestBody.stream) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let fullContent = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n').filter(line => line.trim() !== '');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6);
                        if (data === '[DONE]') continue;

                        try {
                            const parsed = JSON.parse(data);
                            const content = parsed.choices?.[0]?.delta?.content || '';
                            if (content) {
                                fullContent += content;
                                if (onChunk) onChunk(content);
                            }
                        } catch (e) {
                            console.error('Error parsing streaming chunk:', e);
                        }
                    }
                }
            }

            return fullContent;
        } else {
            // Handle non-streaming response
            const data = await response.json();
            
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                console.error('Invalid response structure:', data);
                throw new Error('Invalid response from API');
            }

            return data.choices[0].message.content;
        }
    },
};

console.log('✓ Legacy API loaded');
