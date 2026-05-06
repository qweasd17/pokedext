import { initState } from "./state.js";

export function startREPL() {
  const state = initState();

  state.rl.prompt();

  state.rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    console.log(`Your command was: ${commandName}`);

    const command = state.commands[commandName];
    command.callback(state);

    state.rl.prompt();
  });
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}
