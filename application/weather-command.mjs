import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {weatherApiClient} from "../adapters/weather-api-client.mjs";

export const weatherCommand = {
    command: "/weather",
    description: "Текущая погода в городе. Пример: /weather Москва",

    async execute({chatId, args}) {
        const city = args.trim();

        if (!city) {
            await telegramApiClient.sendMessage(chatId, "Укажи город. Например: /weather Москва");
            return;
        }

        let data;
        try {
            data = await weatherApiClient.getCurrent(city);
        } catch (err) {
            await telegramApiClient.sendMessage(chatId, `❌ ${err.message}`);
            return;
        }

        const {location, current} = data;
        const text =
            `🌍 ${location.name}, ${location.country}\n` +
            `🌡 ${current.temp_c}°C, ощущается как ${current.feelslike_c}°C\n` +
            `☁️ ${current.condition.text}\n` +
            `💧 Влажность: ${current.humidity}%\n` +
            `💨 Ветер: ${current.wind_kph} км/ч`;

        await telegramApiClient.sendMessage(chatId, text);
    },
};
