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

function createApp() {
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
  const URL = {
    createObjectURL: () => 'blob:test-image',
    revokeObjectURL() {}
  };

  vm.runInNewContext(source, { window, document, URL, console });
  return { window, nodes };
}

async function runCase(id, input, expectedPhrases) {
  const { window, nodes } = createApp();
  await window.submitPrompt(input);
  const output = nodes.messages.children.at(-1)?.innerHTML || '';
  for (const phrase of expectedPhrases) {
    assert.ok(output.includes(phrase), `${id}: resposta não contém "${phrase}"`);
  }
  console.log(`${id}: PASS`);
}

async function main() {
  await runCase('TC01 Stardew Valley', 'Stardew Valley roda?', [
    'Stardew Valley', 'Requisitos mínimos'
  ]);
  await runCase('TC02 GTA V com GPU integrada', 'GTA V roda aqui?', [
    'Grand Theft Auto V', 'Não é possível garantir execução'
  ]);
  await runCase('TC04 variação gta v', 'gta v', ['Grand Theft Auto V']);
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
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});