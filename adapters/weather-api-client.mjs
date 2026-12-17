import {WEATHER_API_KEY} from "../../token.mjs";

export const weatherApiClient = {
    baseUrl: "https://api.weatherapi.com/v1",

    async getCurrent(city) {
        const url = `${this.baseUrl}/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&lang=ru`;
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            // { error: { code: 1006, message: "No matching location found." } }
            const message = data.error?.message ?? "Неизвестная ошибка";
            throw new Error(message);
        }

        return data;
    },
};
