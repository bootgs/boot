import { commandMatches } from "./commandMatches.mjs";

/**
 * Lists the protocols that have a command which a command line runs.
 *
 * @param   {string} line - The command line that a tool is about to run.
 * @param   {Array<{commands: string[]}>} protocols - The protocols, as `protocolOf` returns them.
 * @returns {Array<{protocol: {commands: string[]}, command: string}>} The matching protocols, in
 *   the given order, each with the first of its commands that the line runs.
 */
export function commandProtocols(line, protocols) {
  const matched = [];

  for (const protocol of protocols) {
    const command = protocol.commands.find((candidate) => commandMatches(candidate, line));

    if (command !== undefined) matched.push({ protocol, command });
  }

  return matched;
}
