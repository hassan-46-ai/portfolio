import { FlatCompat } from "@eslint/eslintrc";
const c = new FlatCompat({ baseDirectory: import.meta.dirname });
const config = [{ ignores: [".next/**", "next-env.d.ts"] }, ...c.extends("next/core-web-vitals", "next/typescript")];
export default config;
