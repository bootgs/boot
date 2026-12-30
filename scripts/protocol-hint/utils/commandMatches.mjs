/**
 * Tells whether a shell command line runs a command of a protocol.
 *
 * The line is divided into its commands at `;`, `&`, `|`, `(`, `)` and at line ends. The words of
 * the protocol command must be the first words of one of them, after variable assignments such as
 * `CI=1`: `git commit` matches `cd repo && git commit -s`, and does not match `git commit-tree`,
 * `git -C repo commit` or `echo "git commit"`, where the words are an argument.
 *
 * @param   {string}  command - The command of a protocol, for example `git commit`.
 * @param   {string}  line - The command line that a tool is about to run.
 * @returns {boolean} True when the line runs the command.
 */
export function commandMatches(command, line) {
  const words = command.split(/\s+/).filter((word) => word !== "");

  if (words.length === 0) return false;

  return line.split(/[;&|()\n]+/).some((part) => {
    const tokens = part.split(/\s+/).filter((token) => token !== "");
    const start = tokens.findIndex((token) => !/^[A-Za-z_]\w*=/.test(token));

    return start !== -1 && words.every((word, index) => tokens[start + index] === word);
  });
}
