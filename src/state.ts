import { createInterface, Interface } from "node:readline";
import { getCommands } from "./command_exit.js";

export interface CLICommand {
    name: string;
    description: string;
    callback: (state: State) => void;
}

export interface State {
    rl: Interface;
    commands: Record<string, CLICommand>;
}

export function initState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > ",
        }),
        commands: getCommands()
    };
}