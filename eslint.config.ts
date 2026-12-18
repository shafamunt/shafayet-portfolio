import type { Linter } from "eslint";
import coreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config: Linter.Config[] = [
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "coaching/**"] },
  ...coreWebVitals,
  ...nextTypescript,
];

export default config;
