require('dotenv').config();
const fs = require('fs');
const path = require('path');

(async () => {
  const url = process.env.HANDOFF_WEBHOOK_URL;
  if (!url || url.includes('seu-endpoint')) {
    console.error('HANDOFF_WEBHOOK_URL não configurada no .env');
    process.exit(1);
  }

  const payload = {
    evento: 'teste_handoff_merlin_stead',
    canal: 'electron_chat_web',
    timestamp: new Date().toISOString(),
    dados_tecnicos: {
      jogo_consultado: 'Stardew Valley',
      cpu: 'Intel Core i3-10100',
      ram_gb: 8,
      gpu: 'Integrada UHD 630',
      armazenamento_gb: 120,
      diagnostico: 'Payload automatizado de teste'
    },
    dados_pessoais: 'Nenhum dado pessoal enviado'
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });

    const evidence = {
      timestamp: payload.timestamp,
      status_http: response.status,
      ok: response.ok,
      payload: payload
    };

    const logDir = path.join(process.cwd(), 'docs', 'evidencias');
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(path.join(logDir, 'teste-webhook.json'), JSON.stringify(evidence, null, 2), 'utf8');

    console.log(`Webhook: status HTTP ${response.status}; ok=${response.ok}`);
    console.log('Evidência salva em docs/evidencias/teste-webhook.json');
  } catch (error) {
    console.error(`Falha no webhook: ${error.message}`);
    process.exit(1);
  }
})();
