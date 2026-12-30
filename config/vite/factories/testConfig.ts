import { configDefaults, type ViteUserConfig } from "vitest/config";
import { BuildOptions } from "../types";

/**
 * Generates Vitest configuration.
 *
 * @param   {BuildOptions} _options - Build configuration options.
 * @returns {} Vitest configuration object.
 * @see https://vitest.dev/config/
 */
export const testConfig = (_options: BuildOptions): ViteUserConfig["test"] => {
  return {
    globals: true,
    // The tests of the maintenance scripts use node:test and run with `pnpm run test:scripts`.
    exclude: [...configDefaults.exclude, "scripts/**"],
    server: {
      deps: {
        inline: ["apps-script-utils"]
      }
    }
  };
};
