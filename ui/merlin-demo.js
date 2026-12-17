(() => {
  'use strict';

  const presets = {
    basico: { cpu: 'Intel Core i3-10100', ram: 8, gpu: 'Integrada (UHD 630)', disk: 120 },
    medio: { cpu: 'AMD Ryzen 5 5500', ram: 16, gpu: 'GTX 1650 4GB', disk: 250 },
    intermediario: { cpu: 'AMD Ryzen 5 5500', ram: 16, gpu: 'GTX 1650 4GB', disk: 250 },
    gamer: { cpu: 'Intel Core i5-12400F', ram: 16, gpu: 'RTX 3060 12GB', disk: 500 }
  };

  const games = [
    {
      key: 'stardew',
      matches: ['stardew valley'],
      name: 'Stardew Valley',
      genre: 'RPG / simulação',
      summary: 'RPG de fazenda, mineração e convivência em uma pequena vila.',
      minimum: { cpu: '2 GHz', ram: 2, gpu: '256 MB, Shader Model 3.0+', storage: 0.5, dedicated: false, vram: 0 },
      recommended: { cpu: '2 GHz ou superior', ram: 4, gpu: 'Integrada ou dedicada básica', storage: 0.5, dedicated: false, vram: 0 },
      trailer: 'https://www.youtube.com/watch?v=ot7uXNQskhs',
      sourceNote: 'Referência demonstrativa baseada no exemplo documentado do projeto.'
    },
    {
      key: 'gta',
      matches: ['gta v', 'gta 5', 'gtav'],
      name: 'Grand Theft Auto V (versão clássica)',
      genre: 'Ação / mundo aberto',
      summary: 'Jogo de ação em mundo aberto. Os requisitos variam entre edições e atualizações.',
      minimum: { cpu: 'Core 2 Quad', ram: 4, gpu: 'GPU dedicada com 1 GB VRAM', storage: 110, dedicated: true, vram: 1 },
      recommended: { cpu: 'Intel Core i5-3470', ram: 8, gpu: 'GTX 660 com 2 GB VRAM', storage: 110, dedicated: true, vram: 2 },
      trailer: '',
      sourceNote: 'Referência clássica da prévia. Confirme a edição e os requisitos atuais na página oficial.'
    }
  ];

  const input = document.querySelector('#promptInput, #prompt');
  const messages = document.querySelector('#messages');
  const legacyLayout = Boolean(document.querySelector('#promptInput'));
  let fallbackCount = 0;
  let geminiHistory = [];
  let hasStartedInteraction = true;
  let requestInProgress = false;
  let selectedPreviewUrl = '';
  const imageInput = document.querySelector('#imageInput');
  const attachmentPreview = document.querySelector('#attachmentPreview');
  const attachmentPreviewImage = document.querySelector('#attachmentPreviewImage');
  const attachmentPreviewName = document.querySelector('#attachmentPreviewName');

  async function readSelectedImage() {
    const file = document.querySelector('#imageInput')?.files?.[0];
    if (!file) return null;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return null;

    const sourceUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
      reader.readAsDataURL(file);
    });

    const image = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error('Não foi possível processar a imagem.'));
      element.src = sourceUrl;
    });

    const scale = Math.min(1, 1024 / Math.max(image.naturalWidth, 1));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const jpegUrl = canvas.toDataURL('image/jpeg', 0.8);
    const comma = jpegUrl.indexOf(',');
    return {
      mimeType: 'image/jpeg',
      data: comma >= 0 ? jpegUrl.slice(comma + 1) : '',
      previewUrl: jpegUrl
    };
  }

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function readHardware() {
    const value = (selector) => document.querySelector(selector)?.value.trim() ?? '';
    const number = (selector) => {
      const parsed = Number.parseFloat(value(selector).replace(',', '.'));
      return Number.isFinite(parsed) ? parsed : null;
    };

    return {
      cpu: value('#cpu'),
      ram: number('#ram'),
      gpu: value('#gpu'),
      storage: number('#disk, #storage')
    };
  }

  function setPreset(key, button) {
    const preset = presets[key];
    if (!preset) return;

    document.querySelector('#cpu').value = preset.cpu;
    document.querySelector('#ram').value = preset.ram;
    document.querySelector('#gpu').value = preset.gpu;
    document.querySelector('#disk, #storage').value = preset.disk;

    document.querySelectorAll('.preset-btn').forEach((item) => {
      item.classList.toggle('active', item === button);
    });
    document.querySelectorAll('[data-profile]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  }

  function appendMessage(role, html, label, imageUrl) {
    const imageHtml = imageUrl
      ? `<img class="sent-image" src="${imageUrl}" alt="Imagem enviada pelo usuário" style="display:block;max-width:min(320px,100%);max-height:240px;border-radius:10px;margin:8px 0;object-fit:contain;" />`
      : '';
    let messageElement;
    if (legacyLayout) {
      const row = document.createElement('div');
      const merlin = role === 'assistant';
      row.className = `msg-row ${merlin ? 'merlin' : 'user'}`;
      row.innerHTML = `<div class="avatar ${merlin ? 'merlin' : 'user'}">${merlin ? '🧙‍♂️' : '🎮'}</div><div class="bubble">${imageHtml}${html}</div>`;
      messages.append(row);
      messageElement = row;
    } else {
      const article = document.createElement('div');
      const avatar = role === 'assistant' ? '🧙‍♂️' : '🎮';
      article.className = `message ${role === 'assistant' ? 'assistant' : 'user'}`;
      article.innerHTML = `<div class="avatar" aria-hidden="true">${avatar}</div><div class="message-content"><span class="message-label">${label || ''}</span>${imageHtml}${html}</div>`;
      messages.append(article);
      messageElement = article;
    }
    messages.scrollTop = messages.scrollHeight;
    return messageElement;
  }

  function appendSatisfactionPrompt() {
    appendMessage('assistant', `<div class="satisfaction-widget">
      <span>Essa resposta resolveu sua dúvida?</span>
      <button class="satisfaction-btn" type="button" data-satisfaction="yes">Sim</button>
      <button class="satisfaction-btn" type="button" data-satisfaction="no">Não</button>
    </div>`, 'Avaliação rápida');
  }

  messages?.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-satisfaction]');
    const widget = button?.closest('.satisfaction-widget');
    if (!button || !widget || button.disabled) return;

    widget.innerHTML = '<span>Obrigado pela avaliação.</span>';
  });

  function classifyGpu(gpu) {
    const dedicated = /\b(gtx|rtx|radeon\s*rx|rx\s*\d|arc\s*[a-z]?\d)/i.test(gpu);
    const match = gpu.match(/(\d+(?:[.,]\d+)?)\s*gb\b/i);
    return { dedicated, vram: match ? Number.parseFloat(match[1].replace(',', '.')) : null };
  }

  function compareRequirements(game, hardware) {
    const gpu = classifyGpu(hardware.gpu);
    const meets = (requirements) => hardware.ram >= requirements.ram
      && hardware.storage >= requirements.storage
      && (!requirements.dedicated || (gpu.dedicated && gpu.vram !== null && gpu.vram >= requirements.vram));
    const minimumMet = meets(game.minimum);
    const recommendedMet = meets(game.recommended);
    const status = recommendedMet
      ? { label: 'Roda tranquilo', badge: 'badge-ok', state: 'ready' }
      : minimumMet
        ? { label: 'Roda no mínimo', badge: 'badge-mid', state: 'warning' }
        : { label: 'Não recomendado', badge: 'badge-no', state: 'warning' };

    const issues = [];
    if (hardware.ram < game.minimum.ram) issues.push(`RAM abaixo do mínimo (${game.minimum.ram} GB)`);
    if (hardware.storage < game.minimum.storage) issues.push(`espaço abaixo do mínimo (${game.minimum.storage} GB)`);
    if (game.minimum.dedicated && !gpu.dedicated) issues.push('a referência pede GPU dedicada');
    else if (game.minimum.dedicated && (gpu.vram === null || gpu.vram < game.minimum.vram)) issues.push(`VRAM abaixo do mínimo (${game.minimum.vram} GB)`);

    return { gpu, minimumMet, recommendedMet, status, issues };
  }

  function requirementBox(label, requirements) {
    return `<div class="req-box"><strong>${label}</strong><span>CPU: ${escapeHtml(requirements.cpu)}</span><br><span>RAM: ${requirements.ram} GB</span><br><span>GPU: ${escapeHtml(requirements.gpu)}</span><br><span>Armazenamento: ${requirements.storage} GB</span></div>`;
  }

  function gameReply(game, hardware) {
    if (!hardware.cpu || hardware.ram === null || !hardware.gpu) {
      return '<p>Para avaliar a compatibilidade, informe CPU, GPU e RAM do computador. Se não souber encontrar esses dados, posso orientar você com o dxdiag.</p>';
    }

    const comparison = compareRequirements(game, hardware);
    const currentGpu = classifyGpu(hardware.gpu);
    let advice;

    if (comparison.recommendedMet) {
      advice = 'RAM, espaço e classe de GPU atendem à referência recomendada desta demonstração.';
    } else if (comparison.minimumMet) {
      advice = 'O equipamento atende à referência mínima. Tente resolução 720p e gráficos no baixo se houver lentidão.';
    } else {
      advice = `Pontos abaixo da referência: ${comparison.issues.join('; ')}. Não é possível garantir execução. Você pode tentar 720p e gráficos no baixo ou pesquisar alternativas mais leves como Terraria e Stardew Valley.`;
    }

    const trailer = game.trailer
      ? `<a class="trailer-link" href="${game.trailer}" target="_blank" rel="noopener noreferrer">▶ Ver trailer oficial</a>`
      : '';
    const vramNote = game.minimum.dedicated && currentGpu.dedicated && currentGpu.vram === null
      ? '<p class="comparison-note">A VRAM não foi informada no campo da GPU; por isso, a placa não foi comparada.</p>'
      : '';

    return `<div class="verdict-card result ${comparison.status.state === 'warning' ? 'warning' : ''}">
      <div class="verdict-header result-head"><span class="game-name result-title">${escapeHtml(game.name)}</span><span class="badge-status ${comparison.status.badge} verdict">${comparison.status.label}</span></div>
      <div class="req-grid">${requirementBox('Requisitos mínimos', game.minimum)}${requirementBox('Requisitos recomendados', game.recommended)}</div>
      <p><strong>Seu equipamento:</strong> CPU ${escapeHtml(hardware.cpu)} · ${hardware.ram} GB RAM · GPU ${escapeHtml(hardware.gpu)} · ${hardware.storage} GB livres.</p>
      <p><strong>Resultado preliminar:</strong> ${advice}</p>
      <p class="comparison-note">A CPU foi registrada, mas não comparada por benchmark: a base necessária ainda não está conectada. ${escapeHtml(game.sourceNote)}</p>
      <p><strong>Prévia:</strong> ${escapeHtml(game.genre)}. ${escapeHtml(game.summary)}</p>
      ${vramNote}${trailer}
    </div>`;
  }

  function hardwareHelp() {
    return '<p>Sem problema. No Windows, pressione <strong>Win + R</strong>, digite <strong>dxdiag</strong> e aperte Enter. Na aba <strong>Sistema</strong>, veja processador e memória. Na aba <strong>Exibir</strong>, veja a placa de vídeo.</p><p>Preencha apenas CPU, RAM, GPU e espaço livre. Não envie dados pessoais.</p>';
  }

  function emulatorHelp() {
    return '<p>Para jogos de <strong>PS1</strong>, o DuckStation costuma exigir menos do computador. Para <strong>PSP</strong>, existe o PPSSPP. O <strong>PCSX2 (PS2)</strong> pode exigir mais; comece em resolução nativa (1x) e teste jogo por jogo.</p><p>A compatibilidade depende do título e do hardware. Não envio ROMs ou BIOS.</p>';
  }

  function alternativeHelp() {
    return '<p>Você pode pesquisar <strong>Terraria</strong> e <strong>Stardew Valley</strong> como opções leves. Isso não garante compatibilidade; confira os requisitos oficiais de cada versão antes de instalar.</p><p>Se quiser, teste Stardew Valley nesta base demonstrativa.</p>';
  }

  function buildReply(text) {
    const query = String(text || '').toLowerCase().trim();

    if (containsPersonalData(text)) {
      return '<p>Por segurança, não envie dados pessoais. Remova o e-mail, telefone, CPF ou endereço da mensagem e tente novamente.</p>';
    }
    if (/(rom|bios|crack).*(baix|download|link)|(?:baix|download|link).*(rom|bios|crack)|pirataria/i.test(query)) {
      return '<p>Não forneço ROMs, BIOS, cracks ou links piratas. Posso ajudar com compatibilidade e opções legais.</p>';
    }
    if (/\b(instala(r|[çc][aã]o)|alterar|mudar|configurar automaticamente|driver)\b/i.test(query)) {
      return '<p>Não instalo jogos nem altero drivers automaticamente. Posso orientar a configuração e verificar compatibilidade.</p>';
    }
    if (/falar com (um )?(humano|atendente|algu[eé]m)|atendimento humano/i.test(query)) return humanHandoff();
    if (/^(oi|ol[aá]|bom dia|boa tarde|boa noite)\b/i.test(query)) {
      return '<p>Como posso ajudar com um jogo, emulador ou configuração de hardware?</p>';
    }
    if (/\b(valeu|obrigado|obrigada|tchau|at[eé] a pr[oó]xima)\b/i.test(query)) {
      return '<p>Conversa encerrada. Você pode iniciar outra verificação quando precisar.</p>';
    }
    if (/dxdiag|n[aã]o sei|especifica|configura[cç][oõ]es do (meu )?(pc|computador)|minhas specs|pe[cç]as do meu pc/i.test(query)) return hardwareHelp();
    if (/emulador|ps[1-3]|playstation|console retr[oô]/i.test(query)) return emulatorHelp();
    if (/alternativa|jogos leves|mais leve|parecido com/i.test(query)) return alternativeHelp();

    const game = games.find((item) => item.matches.some((match) => query.includes(match)));
    return game ? gameReply(game, readHardware()) : fallbackReply();
  }

  function containsPersonalData(value) {
    const text = String(value || '');
    return /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(text)
      || /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(text)
      || /\b(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2}\)?[\s.-]?)?\d{4,5}[\s.-]?\d{4}\b/.test(text);
  }

  function humanHandoff() {
    const hardware = readHardware();
    return `<p>O encaminhamento para uma pessoa da equipe está previsto, mas ainda não está conectado nesta prévia. <strong>Nenhum dado foi enviado.</strong></p><p>Resumo local: CPU ${escapeHtml(hardware.cpu || 'não informada')}, RAM ${hardware.ram ?? 'não informada'} GB, GPU ${escapeHtml(hardware.gpu || 'não informada')}.</p>`;
  }

  function fallbackReply() {
    fallbackCount += 1;
    if (fallbackCount === 1) {
      return '<p>Desculpa, não encontrei esse jogo na base local da demonstração. Posso procurar uma explicação geral, mas não vou inventar requisitos. Confirme o nome completo ou escolha Stardew Valley ou GTA V.</p>';
    }
    if (fallbackCount === 2) {
      return '<p>Não consegui identificar o pedido. Escolha uma opção: <strong>1.</strong> Verificar jogo · <strong>2.</strong> Encontrar specs · <strong>3.</strong> Emuladores · <strong>4.</strong> Falar com alguém.</p>';
    }
    fallbackCount = 0;
    return humanHandoff();
  }

  function isLocalIntentHandled(text) {
    const query = text.toLowerCase().trim();

    if (containsPersonalData(text)) return true;
    if (/\b(instala(r|[çc][aã]o)|alterar|mudar|configurar automaticamente|driver)\b/i.test(query)) return true;
    if (/(rom|bios|crack).*(baix|download|link)|(?:baix|download|link).*(rom|bios|crack)|pirataria/i.test(query)) return true;
    if (/falar com (um )?(humano|atendente|algu[eé]m)|atendimento humano/i.test(query)) return true;
    if (/^(oi|ol[aá]|bom dia|boa tarde|boa noite)\b/i.test(query)) return true;
    if (/\b(valeu|obrigado|obrigada|tchau|até a pr[oó]xima)\b/i.test(query)) return true;
    if (/dxdiag|n[aã]o sei|especifica|configura[cç][oõ]es do (meu )?(pc|computador)|minhas specs|pe[cç]as do meu pc/i.test(query)) return true;
    if (/emulador|ps[1-3]|playstation|console retr[oô]/i.test(query)) return true;
    if (/alternativa|jogos leves|mais leve|parecido com/i.test(query)) return true;

    return games.some((game) => game.matches.some((match) => query.includes(match)));
  }

  function setComposerBusy(busy) {
    const prompt = document.querySelector('#promptInput, #prompt');
    const imageInput = document.querySelector('#imageInput');
    const sendButton = document.querySelector('.send-btn, .send-button');
    const attachButton = document.querySelector('.attach-btn');
    const removeAttachmentButton = document.querySelector('.attachment-remove');

    if (prompt) prompt.disabled = busy;
    if (imageInput) imageInput.disabled = busy;
    if (attachButton) attachButton.disabled = busy;
    if (removeAttachmentButton) removeAttachmentButton.disabled = busy;
    if (sendButton) {
      sendButton.disabled = busy;
      sendButton.textContent = busy ? 'Consultando...' : (sendButton.classList.contains('send-btn') ? 'Lançar ⚡' : 'Lançar ⚡');
    }
  }

  async function send(text) {
    if (requestInProgress) return;
    const value = String(text || '').trim();
    requestInProgress = true;
    setComposerBusy(true);
    let pendingMessage = null;
    let submitted = false;

    try {
      if (containsPersonalData(value)) {
        submitted = true;
        appendMessage('assistant', buildReply(value), 'Merlin Stead · Privacidade');
        return;
      }

      const selectedImage = await readSelectedImage();
      if (!value && !selectedImage) return;

      submitted = true;
      appendMessage('user', `<p>${escapeHtml(value || 'Analise esta imagem.')}</p>`, 'Você', selectedImage?.previewUrl);

      if (!selectedImage && isLocalIntentHandled(value)) {
        appendMessage('assistant', buildReply(value), 'Merlin Stead · Resposta local');
      } else if (window.merlinApi?.askGemini) {
        pendingMessage = appendMessage('assistant', '<p>Um instante, estou consultando a IA…</p>', 'Merlin Stead · Consultando');
        const isFirstAgentRequest = !hasStartedInteraction;
        hasStartedInteraction = true;
        const result = await window.merlinApi.askGemini({
          message: value || 'Analise esta imagem.',
          hardware: readHardware(),
          image: selectedImage,
          history: geminiHistory,
          isFirstAgentRequest
        });

        if (pendingMessage?.isConnected) pendingMessage.remove();
        pendingMessage = null;

        if (result?.ok) {
          appendMessage('assistant', `<p>${escapeHtml(result.text).replace(/\n/g, '<br>')}</p>`, 'Merlin Stead · Gemini');
          geminiHistory.push({ role: 'user', text: value || 'Analise esta imagem.' });
          geminiHistory.push({ role: 'assistant', text: result.text });
          geminiHistory = geminiHistory.slice(-10);
        } else {
          appendMessage('assistant', `<p>${escapeHtml(result?.text || 'Não foi possível consultar a IA agora.')}</p>`, 'Merlin Stead · Plano B');
        }
      } else {
        appendMessage('assistant', buildReply(value), 'Merlin Stead · Resposta local');
      }
    } catch (error) {
      console.error('Falha ao enviar mensagem:', error);
      appendMessage('assistant', '<p>Não consegui processar o envio. Verifique a imagem ou tente novamente.</p>', 'Merlin Stead · Erro');
    } finally {
      if (pendingMessage?.isConnected) pendingMessage.remove();
      requestInProgress = false;
      setComposerBusy(false);

      if (submitted && input) {
        input.value = '';
        input.focus();
      }
      if (submitted) clearImageAttachment();
      if (submitted) appendSatisfactionPrompt();
    }
  }

  function clearImageAttachment() {
    if (imageInput) imageInput.value = '';
    if (selectedPreviewUrl) URL.revokeObjectURL(selectedPreviewUrl);
    selectedPreviewUrl = '';
    if (attachmentPreviewImage) attachmentPreviewImage.removeAttribute('src');
    if (attachmentPreviewName) attachmentPreviewName.textContent = '';
    if (attachmentPreview) attachmentPreview.hidden = true;
  }

  imageInput?.addEventListener('change', () => {
    const file = imageInput.files?.[0];
    if (selectedPreviewUrl) URL.revokeObjectURL(selectedPreviewUrl);
    selectedPreviewUrl = '';
    if (attachmentPreviewImage) attachmentPreviewImage.removeAttribute('src');
    if (attachmentPreviewName) attachmentPreviewName.textContent = '';
    if (attachmentPreview) attachmentPreview.hidden = true;
    if (!file) return;

    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      clearImageAttachment();
      appendMessage('assistant', '<p>Selecione uma imagem PNG, JPEG ou WebP.</p>', 'Merlin Stead');
      return;
    }

    selectedPreviewUrl = URL.createObjectURL(file);
    if (attachmentPreviewImage) attachmentPreviewImage.src = selectedPreviewUrl;
    if (attachmentPreviewName) attachmentPreviewName.textContent = file.name;
    if (attachmentPreview) attachmentPreview.hidden = false;
  });

  window.setPreset = setPreset;
  window.askQuick = send;
  window.submitPrompt = send;
  window.clearImageAttachment = clearImageAttachment;
  window.requestSatisfaction = appendSatisfactionPrompt;
  window.handleSubmit = (event) => {
    event.preventDefault();
    send(input?.value);
  };

  document.querySelector('#chat-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    send(input?.value);
  }, true);
})();
