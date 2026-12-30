import { globMatches } from "./globMatches.mjs";

/**
 * Lists the protocols whose `paths` patterns match a file.
 *
 * @param   {string} path - Path of the file, relative to the repository root, with `/` separators.
 * @param   {Array<{paths: string[]}>} protocols - The protocols, as `protocolOf` returns them.
 * @returns {Array<{paths: string[]}>} The matching protocols, in the given order.
 */
export function matchingProtocols(path, protocols) {
  return protocols.filter((protocol) => protocol.paths.some((glob) => globMatches(glob, path)));
}
