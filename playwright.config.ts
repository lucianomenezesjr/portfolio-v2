import {defineConfig} from '@playwright/test';
const useProduction=process.env.PLAYWRIGHT_USE_PROD==='1'||Boolean(process.env.CI);
export default defineConfig({testDir:'./tests',use:{baseURL:'http://localhost:3000'},webServer:{command:useProduction?'npm run start -- --hostname 127.0.0.1 --port 3000':'npm run dev',url:'http://localhost:3000',reuseExistingServer:!process.env.CI}});
