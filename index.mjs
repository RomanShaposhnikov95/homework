import {serve} from "@hono/node-server";
import {httpApp} from "./presentation/http-app.mjs";
import {telegramApiClient} from "./adapters/telegram-api-client.mjs";
import {commandRegistry} from "./application/command-registry.mjs";
import {WEBHOOK_URL} from "../token.mjs";

const PORT = Number(process.env.PORT ?? 3002);

serve({fetch: httpApp.fetch, port: PORT}, async (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);

    const webhookUrl = process.env.WEBHOOK_URL + "/telegram/webhook";

    const [webhookResult, commandsResult] = await Promise.all([
        telegramApiClient.setWebhook(webhookUrl),
        telegramApiClient.setMyCommands(commandRegistry.all()),
    ]);

    console.log("setWebhook:", webhookResult);
    console.log("setMyCommands:", commandsResult);
});