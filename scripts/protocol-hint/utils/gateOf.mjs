/**
 * Writes the text that holds a command until an assistant has read the protocol of that command.
 *
 * @param   {{file: string, name: string, body: string}} protocol - The protocol.
 * @param   {string} command - The command of the protocol that the assistant is about to run.
 * @returns {string} The reason for the refusal: two sentences and the checklist of the protocol.
 */
export function gateOf(protocol, command) {
  return [
    `The protocol "${protocol.name}" (${protocol.file}) applies to \`${command}\`.`,
    "The command did not run: this first attempt of the session is held so that you read the checklist. " +
      "Go through every item, then run the command again:",
    "",
    protocol.body
  ].join("\n");
}
