/**
 * Reads the fields of a protocol that the hint needs.
 *
 * @param   {string} file - Path of the protocol, relative to the repository root.
 * @param   {string} text - Content of the protocol.
 * @returns {{file: string, name: string, trigger: string, paths: string[], commands: string[], body: string}}
 *   The name and the trigger from the header, the `paths` patterns and the `commands` (each empty
 *   when the header has none), and the text after the header.
 */
export function protocolOf(file, text) {
  const header = /^---\n([\s\S]*?)\n---\n/.exec(text);
  const protocol = { file, name: "", trigger: "", paths: [], commands: [], body: text.trim() };

  if (!header) return protocol;

  protocol.body = text.slice(header[0].length).trim();

  let list = null;

  for (const line of header[1].split("\n")) {
    const field = /^([a-z-]+):\s*(.*)$/.exec(line);
    const item = /^\s+-\s+(.+)$/.exec(line);

    if (field) {
      list = field[1];

      if (field[1] === "name" || field[1] === "trigger") protocol[field[1]] = field[2].trim();
    } else if (item && (list === "paths" || list === "commands")) {
      protocol[list].push(item[1].trim().replace(/^(["'])(.*)\1$/, "$2"));
    }
  }

  return protocol;
}
