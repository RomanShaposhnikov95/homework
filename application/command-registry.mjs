import {startCommand} from "./start-command.mjs";
import {weatherCommand} from "./weather-command.mjs";
import {convertCommand} from "./convert-command.mjs";

const commands = new Map([
    [startCommand.command, startCommand],
    [weatherCommand.command, weatherCommand],
    [convertCommand.command, convertCommand],
]);

export const commandRegistry = {
    get(commandName) {
        // "/start@BotName" → "/start"
        const name = commandName.split("@")[0];
        return commands.get(name) ?? null;
    },

    all() {
        return [...commands.values()];
    },
};
