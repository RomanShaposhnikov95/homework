import {TELEGRAM_TOKEN, WEBHOOK_SECRET} from "../../token.mjs";

export const telegramApiClient = {
    baseUrl: `https://api.telegram.org/bot${TELEGRAM_TOKEN}`,

    async sendMessage(chatId, text) {
        await fetch(`${this.baseUrl}/sendMessage`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, text}),
        });
    },

    async setWebhook(webhookUrl) {
        const response = await fetch(`${this.baseUrl}/setWebhook`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({url: webhookUrl, secret_token: WEBHOOK_SECRET}),
        });
        return response.json();
    },

    // commands: [{ command: "/start", description: "..." }, ...]
    async setMyCommands(commands) {
        const response = await fetch(`${this.baseUrl}/setMyCommands`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                commands: commands.map(({command, description}) => ({
                    command: command.replace(/^\//, ""), // API ожидает "start", не "/start"
                    description,
                })),
            }),
        });
        return response.json();
    }
};