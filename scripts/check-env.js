require('dotenv').config();

const geminiConfigured = Boolean(process.env.GEMINI_API_KEY && !/^sua_chave_aqui$/i.test(process.env.GEMINI_API_KEY));
const webhookConfigured = Boolean(process.env.HANDOFF_WEBHOOK_URL && !process.env.HANDOFF_WEBHOOK_URL.includes('seu-endpoint'));

console.log(`GEMINI_API_KEY: ${geminiConfigured ? 'configurada' : 'não configurada'}`);
console.log(`HANDOFF_WEBHOOK_URL: ${webhookConfigured ? 'configurada' : 'não configurada'}`);
process.exit(geminiConfigured ? 0 : 1);
