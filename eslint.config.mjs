import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// Flat config (ESLint 9). Same ruleset as the old .eslintrc's
// "next/core-web-vitals"; `next lint` was removed in Next 16.
export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", ".open-next/**", ".wrangler/**", "next-env.d.ts"]),
]);
