/**
 * Tells whether a path is a source file that Stryker should mutate.
 *
 * @param   {string}  path - Path relative to the repository root.
 * @returns {boolean} True for a `.ts` file under `src/` that is not a declaration or an index file.
 */
export function isMutable(path) {
  return (
    path.startsWith("src/") &&
    path.endsWith(".ts") &&
    !path.endsWith(".d.ts") &&
    !path.endsWith("/index.ts")
  );
}
