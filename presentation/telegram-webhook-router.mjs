import {Hono} from "hono";
import {WEBHOOK_SECRET} from "../../token.mjs";
import {commandRegistry} from "../application/command-registry.mjs";

// Mounted under /telegram in httpApp, so this route is POST /telegram/webhook
export const telegramWebhookRouter = new Hono();

telegramWebhookRouter.post("/webhook", async (c) => {
    if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
        return c.json({message: "Unauthorized"}, 401);
    }

    const update = await c.req.json();

    // Игнорируем апдейты без текстового сообщения (callback_query, edited_message и т.п.)
    if (!update.message?.text) {
        return c.json({});
    }

    const {chat, text} = update.message;

    if (text.startsWith("/")) {
        const [commandName, ...rest] = text.split(" ");
        const command = commandRegistry.get(commandName);
        if (command) {
            await command.execute({chatId: chat.id, args: rest.join(" "), registry: commandRegistry});
        }
    }

    return c.json({});
});
