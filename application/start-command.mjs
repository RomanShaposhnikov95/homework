import {telegramApiClient} from "../adapters/telegram-api-client.mjs";

export const startCommand = {
    command: "/start",
    description: "Начало работы и список команд",

    async execute({chatId, registry}) {
        const commandList = registry
            .all()
            .map((cmd) => `${cmd.command} — ${cmd.description}`)
            .join("\n");

        const text =
            `👋 Привет! Я эхо-бот.\n\n` +
            `Просто напиши мне что-нибудь, и я повторю это через 5 секунд 🐒\n\n` +
            `📋 Доступные команды:\n${commandList}`;

        await telegramApiClient.sendMessage(chatId, text);
    },
};
