async function enviarHandoff(dadosTecnicos, options = {}) {
  const url = options.url || process.env.HANDOFF_WEBHOOK_URL;
  const fetchRequest = options.fetch || fetch;

  if (!url || url.includes('seu-endpoint')) {
    return { ok: false, status: 0, text: 'URL de webhook ainda não configurada no arquivo .env.' };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return { ok: false, status: 0, text: 'A URL de webhook configurada é inválida.' };
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    return { ok: false, status: 0, text: 'A URL de webhook deve usar HTTP ou HTTPS.' };
  }
  const isLoopback = ['localhost', '127.0.0.1', '::1'].includes(parsedUrl.hostname);
  if (parsedUrl.protocol !== 'https:' && !isLoopback) {
    return { ok: false, status: 0, text: 'Webhooks externos devem usar HTTPS.' };
  }

  const payload = {
    evento: 'handoff_humano_merlin_stead',
    canal: 'electron_chat_web',
    timestamp: new Date().toISOString(),
    dados_tecnicos: {
      jogo_consultado: dadosTecnicos?.jogo_consultado || 'Não informado',
      cpu: dadosTecnicos?.hardware?.cpu || 'Não informada',
      ram_gb: dadosTecnicos?.hardware?.ram ?? null,
      gpu: dadosTecnicos?.hardware?.gpu || 'Não informada',
      armazenamento_gb: dadosTecnicos?.hardware?.storage ?? null,
      diagnostico: dadosTecnicos?.diagnostico || 'Não informado'
    },
    dados_pessoais: 'Nenhum dado pessoal enviado'
  };

  try {
    const response = await fetchRequest(parsedUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
      return { ok: false, status: response.status, text: 'O webhook rejeitou o chamado.' };
    }
    return { ok: true, status: response.status, text: 'Chamado técnico enviado ao suporte.' };
  } catch (error) {
    return { ok: false, status: 0, text: 'Não foi possível conectar ao webhook.' };
  }
}

module.exports = { enviarHandoff };