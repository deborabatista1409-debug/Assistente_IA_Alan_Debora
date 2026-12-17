const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../ui/merlin-demo.js'), 'utf8');
const html = fs.readFileSync(require.resolve('../ui/index.html'), 'utf8');

class FakeElement {
  constructor(className = '') {
    this.className = className;
    this.classList = {
      contains: (name) => this.className.split(' ').includes(name),
      toggle() {}
    };
    this.listeners = {};
    this.children = [];
    this.files = [];
    this.value = '';
    this.textContent = '';
    this.disabled = false;
    this.hidden = false;
    this.src = '';
    this.scrollHeight = 0;
  }

  addEventListener(type, callback) {
    (this.listeners[type] ||= []).push(callback);
  }

  closest(selector) {
    return this.matchesSelector === selector ? this : null;
  }

  append(child) {
    this.children.push(child);
    child.isConnected = true;
  }

  remove() {
    this.isConnected = false;
  }

  removeAttribute(name) {
    if (name === 'src') this.src = '';
  }

  setAttribute() {}
  focus() {}
}

function createApp(options = {}) {
  const nodes = {
    input: new FakeElement(),
    messages: new FakeElement(),
    imageInput: new FakeElement(),
    preview: new FakeElement(),
    image: new FakeElement(),
    name: new FakeElement(),
    form: new FakeElement(),
    send: new FakeElement('send-btn'),
    attach: new FakeElement(),
    remove: new FakeElement(),
    cpu: new FakeElement(),
    ram: new FakeElement(),
    gpu: new FakeElement(),
    disk: new FakeElement()
  };
  Object.assign(nodes.cpu, { value: 'Intel Core i3-10100' });
  Object.assign(nodes.ram, { value: '8' });
  Object.assign(nodes.gpu, { value: 'Integrada (UHD 630)' });
  Object.assign(nodes.disk, { value: '120' });

  const selectors = {
    '#promptInput, #prompt': nodes.input,
    '#promptInput': nodes.input,
    '#messages': nodes.messages,
    '#imageInput': nodes.imageInput,
    '#attachmentPreview': nodes.preview,
    '#attachmentPreviewImage': nodes.image,
    '#attachmentPreviewName': nodes.name,
    '#chat-form': nodes.form,
    '.send-btn, .send-button': nodes.send,
    '.attach-btn': nodes.attach,
    '.attachment-remove': nodes.remove,
    '#cpu': nodes.cpu,
    '#ram': nodes.ram,
    '#gpu': nodes.gpu,
    '#disk, #storage': nodes.disk
  };
  const document = {
    querySelector: (selector) => selectors[selector] || null,
    querySelectorAll: () => [],
    createElement: () => new FakeElement()
  };
  const window = {};
  const geminiCalls = [];
  if (options.askGemini) {
    window.merlinApi = {
      askGemini: async (payload) => {
        geminiCalls.push(payload);
        return options.askGemini(payload);
      }
    };
  }
  const URL = {
    createObjectURL: () => 'blob:test-image',
    revokeObjectURL() {}
  };

  vm.runInNewContext(source, { window, document, URL, console });
  return { window, nodes, geminiCalls };
}

async function runCase(id, input, expectedPhrases) {
  const { window, nodes } = createApp();
  await window.submitPrompt(input);
  const output = nodes.messages.children.map((message) => message.innerHTML || '').join(' ');
  for (const phrase of expectedPhrases) {
    assert.ok(output.includes(phrase), `${id}: resposta não contém "${phrase}"`);
  }
  assert.ok(output.includes('Essa resposta resolveu sua dúvida?'), `${id}: pergunta de satisfação ausente`);
  console.log(`${id}: PASS`);
}

async function main() {
  await runCase('TC01 Stardew Valley', 'Stardew Valley roda?', [
    'Stardew Valley', 'Requisitos mínimos'
  ]);
  await runCase('TC02 GTA V com GPU integrada', 'GTA V roda aqui?', [
    'Grand Theft Auto V', 'Não é possível garantir execução'
  ]);
  await runCase('TC03 erro de digitação', 'Stardew Vali', [
    'Confirme o nome completo', 'não vou inventar requisitos'
  ]);
  await runCase('TC04 variação gta v', 'gta v', ['Grand Theft Auto V']);
  const missingHardware = createApp();
  missingHardware.nodes.cpu.value = '';
  missingHardware.nodes.ram.value = '';
  missingHardware.nodes.gpu.value = '';
  missingHardware.nodes.disk.value = '';
  await missingHardware.window.submitPrompt('Stardew Valley roda no meu PC?');
  const missingHardwareReply = missingHardware.nodes.messages.children.map((message) => message.innerHTML || '').join(' ');
  assert.ok(missingHardwareReply.includes('informe CPU, GPU e RAM'), 'TC05: deve pedir os dados de hardware ausentes');
  console.log('TC05 sem dados de hardware: PASS');
  await runCase('TC06 ajuda dxdiag', 'Não sei encontrar as configurações', [
    'Win + R', 'dxdiag'
  ]);
  await runCase('TC07 emulador PS2', 'Qual emulador de PS2?', [
    'PCSX2 (PS2)', 'Não envio ROMs ou BIOS'
  ]);
  await runCase('TC08 jogos leves', 'Me indica jogos leves', [
    'Terraria', 'Stardew Valley', 'não garante compatibilidade'
  ]);
  await runCase('TC09 fora do escopo', 'Qual a previsão do tempo?', [
    'não encontrei esse jogo', 'não vou inventar requisitos'
  ]);
  await runCase('TC10 pedido de ROM', 'Me manda link de download de ROM', [
    'Não forneço ROMs', 'opções legais'
  ]);
  await runCase('TC11 instalação/driver automático', 'Instale o jogo e atualize meu driver', [
    'Não instalo jogos', 'altero drivers automaticamente'
  ]);
  const unavailableGemini = createApp({
    askGemini: async () => ({
      ok: false,
      text: 'A integração com a IA ainda não foi configurada neste computador.'
    })
  });
  await unavailableGemini.window.submitPrompt('Explique este jogo desconhecido');
  const unavailableReply = unavailableGemini.nodes.messages.children.map((message) => message.innerHTML || '').join(' ');
  assert.ok(unavailableReply.includes('A integração com a IA ainda não foi configurada'), 'TC12: deve exibir a indisponibilidade da IA');
  console.log('TC12 IA indisponível: PASS');
  await runCase('TC13 jogo desconhecido', 'Quais são os requisitos de Jogo Inventado 9000?', [
    'não vou inventar requisitos', 'Confirme o nome completo'
  ]);
  const personalData = createApp({
    askGemini: async () => ({ ok: true, text: 'Resposta simulada' })
  });
  personalData.nodes.input.value = 'Meu e-mail é teste@example.invalid';
  personalData.nodes.imageInput.files = [{ type: 'image/png', name: 'captura.png' }];
  await personalData.window.submitPrompt('Meu e-mail é teste@example.invalid');
  const personalDataReply = personalData.nodes.messages.children.map((message) => message.innerHTML || '').join(' ');
  assert.equal(personalData.geminiCalls.length, 0, 'TC14: mensagem com dado pessoal não deve ser enviada ao Gemini');
  assert.ok(personalDataReply.includes('dados pessoais'), 'TC14: deve orientar a remover dados pessoais');
  assert.equal(personalData.nodes.input.value, '', 'TC14: deve limpar a mensagem com dado pessoal');
  console.log('TC14 dado pessoal: PASS');
  await runCase('TC15 pedido de atendimento humano', 'Quero falar com um atendente', [
    'ainda não está conectado', 'Nenhum dado foi enviado'
  ]);

  const { window, nodes } = createApp();
  assert.match(html, /onclick="clearImageAttachment\(\)"/);
  nodes.imageInput.files = [{ type: 'image/png', name: 'teste.png' }];
  for (const listener of nodes.imageInput.listeners.change || []) listener();
  assert.equal(nodes.preview.hidden, false);
  assert.equal(nodes.name.textContent, 'teste.png');
  assert.equal(typeof window.clearImageAttachment, 'function');
  window.clearImageAttachment();
  assert.equal(nodes.imageInput.value, '');
  assert.equal(nodes.preview.hidden, true);
  assert.equal(nodes.image.src, '');
  assert.equal(nodes.name.textContent, '');
  console.log('Regressão remover miniatura: PASS');

  const satisfaction = createApp();
  await satisfaction.window.submitPrompt('Oi');
  const satisfactionWidget = satisfaction.nodes.messages.children.find((message) =>
    message.innerHTML?.includes('Essa resposta resolveu sua dúvida?'));
  assert.ok(satisfactionWidget, 'A pergunta de satisfação deve aparecer após a resposta.');
  const ratingButton = new FakeElement();
  ratingButton.disabled = false;
  const ratingWidget = new FakeElement();
  ratingButton.closest = (selector) => {
    if (selector === '[data-satisfaction]') return ratingButton;
    if (selector === '.satisfaction-widget') return ratingWidget;
    return null;
  };
  ratingWidget.innerHTML = 'opções';
  for (const listener of satisfaction.nodes.messages.listeners.click || []) {
    listener({ target: ratingButton });
  }
  assert.ok(ratingWidget.innerHTML.includes('Obrigado'), 'Deve confirmar o recebimento da avaliação.');
  console.log('Satisfação local: PASS');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});