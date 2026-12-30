/**
 * Writes the text that tells an assistant which protocol applies to a file.
 *
 * @param   {{file: string, name: string, trigger: string, body: string}} protocol - The protocol.
 * @param   {string} path - Path of the file, relative to the repository root.
 * @returns {string} The hint: one sentence and the checklist of the protocol.
 */
export function hintOf(protocol, path) {
  return [
    `The protocol "${protocol.name}" (${protocol.file}) applies to ${path}.`,
    `Trigger: ${protocol.trigger}. Go through every item before you report the change as done:`,
    "",
    protocol.body
  ].join("\n");
}
