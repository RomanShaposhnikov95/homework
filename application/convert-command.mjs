import {telegramApiClient} from "../adapters/telegram-api-client.mjs";
import {frankfurterApiClient} from "../adapters/frankfurter-api-client.mjs";

export const convertCommand = {
    command: "/convert",
    description: "Перевод суммы в USD. Пример: /convert 100 EUR",

    async execute({chatId, args}) {
        const [rawAmount, rawCurrency] = args.trim().split(/\s+/);

        if (!rawAmount || !rawCurrency) {
            await telegramApiClient.sendMessage(chatId, "Укажи сумму и валюту. Например: /convert 100 EUR");
            return;
        }

        const amount = Number(rawAmount);
        if (isNaN(amount) || amount <= 0) {
            await telegramApiClient.sendMessage(chatId, "Сумма должна быть положительным числом. Например: /convert 100 EUR");
            return;
        }

        const currency = rawCurrency.toUpperCase();

        if (currency === "USD") {
            await telegramApiClient.sendMessage(chatId, `${amount} USD = ${amount} USD 🙂`);
            return;
        }

        let rate;
        try {
            rate = await frankfurterApiClient.getRate(currency, "USD");
        } catch (err) {
            await telegramApiClient.sendMessage(chatId, `❌ ${err.message}`);
            return;
        }

        const result = (amount * rate).toFixed(2);
        const rateFormatted = rate.toFixed(4);

        await telegramApiClient.sendMessage(
            chatId,
            `💱 ${amount} ${currency} = ${result} USD\n📈 Курс: 1 ${currency} = ${rateFormatted} USD`
        );
    },
};
