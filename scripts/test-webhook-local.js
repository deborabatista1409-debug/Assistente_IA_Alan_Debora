const assert = require('node:assert/strict');
const http = require('node:http');
const { enviarHandoff } = require('../handoff');

async function main() {
  let receivedPayload;
  const server = http.createServer((request, response) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', (chunk) => { body += chunk; });
    request.on('end', () => {
      receivedPayload = JSON.parse(body);
      response.writeHead(204);
      response.end();
    });
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const result = await enviarHandoff({
      jogo_consultado: 'Stardew Valley',
      hardware: { cpu: 'CPU de teste', ram: 8, gpu: 'GPU de teste', storage: 120 },
      diagnostico: 'Teste local automatizado; nenhum dado pessoal.'
    }, { url: `http://127.0.0.1:${port}/handoff` });

    assert.equal(result.ok, true);
    assert.equal(result.status, 204);
    assert.equal(receivedPayload.evento, 'handoff_humano_merlin_stead');
    assert.equal(receivedPayload.dados_tecnicos.jogo_consultado, 'Stardew Valley');
    assert.equal(receivedPayload.dados_tecnicos.ram_gb, 8);
    assert.equal(receivedPayload.dados_pessoais, 'Nenhum dado pessoal enviado');
    console.log('Webhook local: PASS (HTTP 204; payload técnico recebido)');

    const insecureResult = await enviarHandoff({}, { url: 'http://example.com/handoff' });
    assert.equal(insecureResult.ok, false);
    assert.match(insecureResult.text, /HTTPS/);
    console.log('Webhook remoto sem HTTPS bloqueado: PASS');
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});