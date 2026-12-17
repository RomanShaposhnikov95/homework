export const frankfurterApiClient = {
    baseUrl: "https://api.frankfurter.dev/v2",

    async getRate(from, to = "USD") {
        const response = await fetch(
            `${this.baseUrl}/rate/${encodeURIComponent(from)}/${encodeURIComponent(to)}`
        );
        const data = await response.json();

        if (!response.ok) {
            // { status: 422, message: "invalid currency: ABC" }
            throw new Error(data.message ?? "Неизвестная ошибка");
        }

        return data.rate;
    },
};
