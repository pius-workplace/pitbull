import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { pitbull: { orange: '#F36B2B', ink: '#090909', panel: '#141414' } } } }, plugins: [] };
export default config;
