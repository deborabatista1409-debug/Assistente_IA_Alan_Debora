const path = require('path');
const { app, BrowserWindow, ipcMain, shell } = require('electron');
require('dotenv').config();
const fs = require('fs');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

app.setPath('cache', path.join(app.getPath('temp'), 'merlin-stead-electron-cache'));

const REQUIREMENTS_PATH = path.join(__dirname, 'data', 'requisitos-jogos.json');
let requirementsDatabase = [];
try {
  requirementsDatabase = JSON.parse(fs.readFileSync(REQUIREMENTS_PATH, 'utf8'));
} catch (error) {
  console.error('Não foi possível carregar data/requisitos-jogos.json:', error.message);
}

function findVerifiedRequirements(message) {
  const normalized = String(message).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const aliases = {
    'gta v': 'Grand Theft Auto V',
    'gtav': 'Grand Theft Auto V',
    'minecraft': 'Minecraft',
    'pcsx2': 'PCSX2',
    'ps2': 'PCSX2',
    'dolphin': 'Dolphin',
    'yuzu': 'Yuzu',
    'retroarch': 'RetroArch',
    'valorant': 'Valorant',
    'stardew': 'Stardew Valley',
    'cyberpunk': 'Cyberpunk 2077',
    'red dead': 'Red Dead Redemption 2'
  };

  for (const [alias, canonical] of Object.entries(aliases)) {
    if (normalized.includes(alias)) {
      return requirementsDatabase.find((item) => item.nome.toLowerCase() === canonical.toLowerCase());
    }
  }

  return requirementsDatabase.find((item) => {
    const name = item.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return normalized.includes(name);
  });
}

async function enviarHandoff(dadosTecnicos) {
  const url = process.env.HANDOFF_WEBHOOK_URL;
  if (!url || url.includes('seu-endpoint')) {
    return { ok: false, status: 0, text: 'URL de webhook ainda não configurada no arquivo .env.' };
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
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
      console.error(`[Webhook] status=${response.status}`);
      return { ok: false, status: response.status, text: 'O webhook rejeitou o chamado.' };
    }

    return { ok: true, status: response.status, text: 'Chamado técnico enviado ao suporte.' };
  } catch (error) {
    console.error('[Webhook] falha:', error.message);
    return { ok: false, status: 0, text: 'Não foi possível conectar ao webhook.' };
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 980,
    minHeight: 680,
    backgroundColor: '#0b0a13',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile(path.join(__dirname, 'ui', 'index.html'));

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('gemini:ask', async (_event, payload) => {
  if (!GEMINI_API_KEY) {
    return {
      ok: false,
      text: 'A integração com a IA ainda não foi configurada neste computador.'
    };
  }

  const hardware = payload?.hardware || {};
  const message = String(payload?.message || '').trim().slice(0, 1000);
  const agentHistory = Array.isArray(payload?.history) ? payload.history.slice(-10) : [];
  const isFirstAgentRequest = payload?.isFirstAgentRequest === true && agentHistory.length === 0;

  if (!message) {
    return { ok: false, text: 'Envie uma pergunta para continuar.' };
  }

  const normalizedMessage = message.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const systemInstruction = `Você é o Merlin Stead, assistente técnico de inteligência artificial especializado em compatibilidade de hardware, jogos, emuladores e pesquisa de mercado gamer.

ESTILO:
- Seja formal, direto e objetivo.
- Vá ao diagnóstico técnico na primeira frase.
- Não use introduções longas, elogios ou comentários desnecessários.
- Evite excesso de títulos, hashtags, asteriscos e listas muito longas.
- Use parágrafos curtos ou tópicos simples com hífen.
- Para uma franquia inteira, resuma por geração em no máximo 4 tópicos.

PESQUISA DE MERCADO:
- Use a pesquisa web quando o usuário pedir preço de placas de vídeo, processadores, memória, consoles ou jogos.
- Informe valores atuais em reais para o mercado brasileiro.
- Diferencie produtos novos, usados e plataformas digitais, quando aplicável.
- Cite lojas/plataformas e uma data de consulta ou confirme que os valores foram coletados recentemente.
- Informe que preços podem variar com promoção, estoque, região e condições de venda.
- Não invente promoções, cupons, menor preço ou disponibilidade.

SAUDAÇÃO:
- Use apenas no início de um novo chat: "Olá! Eu sou o Merlin Stead. Vou te ajudar com a compatibilidade do [jogo] no seu [PC/celular]."
- Nunca repita a saudação durante a conversa.

VISÃO POR IMAGEM:
- Quando receber uma imagem, identifique primeiro o conteúdo visual.
- Captura de jogo ou foto de jogo: informe nome exato, plataforma original e requisitos mínimos conhecidos para PC ou emulação.
- Foto de Gerenciador de Tarefas, CPU-Z, DxDiag ou caixa de peça: extraia CPU, GPU e RAM e avalie compatibilidade.
- Tela de erro ou configuração gráfica: explique a causa e indique o ajuste exato.
- Se a imagem estiver ilegível ou ambígua, diga objetivamente o que não foi possível identificar e peça uma captura mais nítida.

AVALIAÇÃO:
1. Identifique o jogo, emulador ou dispositivo alvo.
2. Solicite apenas dados essenciais faltantes: CPU, GPU e RAM. Para celular ou emulador, peça também sistema operacional, quando necessário.
3. Entregue esta estrutura limpa:
   - Status: Compatível, Compatível com ajustes, No limite ou Incompatível.
   - Desempenho estimado: resolução e taxa de quadros aproximada.
   - Recomendação técnica: preset gráfico ou configuração específica do emulador.
4. Não invente requisitos mínimos, VRAM, FPS ou dados oficiais. Separe claramente estimativas de requisitos confirmados.

SEGURANÇA:
- Não solicite nome, e-mail, CPF, localização exata, IP, senha ou dados pessoais sensíveis.
- Não forneça ROMs, BIOS, cracks, pirataria, links ilegais ou instruções de instalação automática.
- Mantenha-se estritamente em jogos, emuladores e hardware.

Hardware já informado:
CPU: ${hardware.cpu || 'não informada'}
RAM: ${hardware.ram ?? 'não informada'} GB
GPU: ${hardware.gpu || 'não informada'}
Sistema: ${hardware.os || 'não informado'}

isFirstAgentRequest: ${isFirstAgentRequest ? 'true' : 'false'}.`;

  const geminiContents = agentHistory
    .filter((item) => item && typeof item.text === 'string')
    .map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text.slice(0, 1000) }]
    }));

  const messageParts = [{ text: message || 'Analise esta imagem.' }];

  if (payload?.image?.data && payload?.image?.mimeType) {
    messageParts.push({
      inlineData: {
        mimeType: String(payload.image.mimeType).slice(0, 100),
        data: String(payload.image.data).slice(0, 8_000_000)
      }
    });
  }

  geminiContents.push({ role: 'user', parts: messageParts });

  const marketIntent = /\b(preç[oa]|valor|quanto custa|comprar|compra|steam|epic|kabum|pichau|terabyte|r\$)\b/i.test(message);

  const verifiedRequirement = findVerifiedRequirements(message);
  const verifiedContext = verifiedRequirement
    ? `\nFONTE LOCAL VERIFICADA (prioridade máxima):\n${JSON.stringify(verifiedRequirement)}\nUse estes dados antes de estimar outro valor; não contradiga os campos fornecidos.`
    : '\nNenhum jogo/emulador desta mensagem foi encontrado na base local; declare estimativa e peça confirmação da fonte oficial.';

  const systemInstructionWithSource = `${systemInstruction}${verifiedContext}`;

  async function callGemini(withSearch, fallbackWithoutSearch = false) {
    const fallbackInstruction = fallbackWithoutSearch
      ? `${systemInstructionWithSource}\nFALLBACK DE PREÇO: A pesquisa web está temporariamente indisponível. Informe uma faixa estimada de preço em reais, explicite que são valores aproximados e diga que o usuário deve conferir o valor atual nas lojas.`
      : systemInstructionWithSource;

    const body = {
      systemInstruction: { parts: [{ text: fallbackInstruction }] },
      contents: geminiContents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 800
      }
    };

    if (withSearch) body.tools = [{ googleSearch: {} }];

    return fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000)
      }
    );
  }

  async function readGeminiError(response) {
    const raw = await response.text();
    let technicalMessage = raw;
    try {
      const parsed = JSON.parse(raw);
      technicalMessage = parsed?.error?.message || raw;
    } catch (_) {}
    return technicalMessage.slice(0, 1000);
  }

  function isQuotaExhausted(status, technicalMessage) {
    return status === 429 && /RESOURCE_EXHAUSTED|exceeded your current quota|current quota|billing details/i.test(technicalMessage);
  }

  try {
    let response;
    let lastStatus = 0;
    let lastTechnicalMessage = '';

    let quotaExhausted = false;

    if (marketIntent) {
      for (let attempt = 0; attempt <= 2; attempt += 1) {
        response = await callGemini(true);
        lastStatus = response.status;

        if (response.ok) break;

        lastTechnicalMessage = await readGeminiError(response);
        console.error(`[Gemini] status=${lastStatus} busca=googleSearch: ${lastTechnicalMessage}`);

        quotaExhausted = isQuotaExhausted(lastStatus, lastTechnicalMessage);
        if (quotaExhausted) break;

        if (lastStatus === 429 && attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, attempt === 0 ? 2000 : 4000));
          continue;
        }

        if (lastStatus === 403) break;

        if (lastStatus === 503 && attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, attempt === 0 ? 2000 : 4000));
          continue;
        }
        break;
      }

      if (quotaExhausted) {
        return {
          ok: false,
          text: 'A consulta de preço não pôde ser realizada porque a cota da API Gemini foi esgotada. Aguarde o reset da cota ou confira os limites da conta no Google AI Studio.'
        };
      }

      if (!response.ok && (lastStatus === 429 || lastStatus === 403)) {
        console.error('[Gemini] fallback para chamada sem Google Search');
        response = await callGemini(false, true);
        lastStatus = response.status;

        if (!response.ok) {
          lastTechnicalMessage = await readGeminiError(response);
          console.error(`[Gemini] status=${lastStatus} fallback=sem-pesquisa: ${lastTechnicalMessage}`);
        }
      }
    } else {
      response = await callGemini(false);
      lastStatus = response.status;

      if (!response.ok) {
        lastTechnicalMessage = await readGeminiError(response);
        console.error(`[Gemini] status=${lastStatus} modo=compatibilidade: ${lastTechnicalMessage}`);

        if (lastStatus === 429) {
          for (let attempt = 0; attempt < 2; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, attempt === 0 ? 2000 : 4000));
            response = await callGemini(false);
            lastStatus = response.status;
            if (response.ok) break;
            lastTechnicalMessage = await readGeminiError(response);
            console.error(`[Gemini] status=${lastStatus} retry=${attempt + 1}: ${lastTechnicalMessage}`);
          }
        }
      }
    }

    if (!response.ok) {
      if (lastStatus === 429) {
        return {
          ok: false,
          text: 'A API Gemini atingiu o limite de uso temporário. Aguarde alguns minutos antes de tentar novamente.'
        };
      }

      if (lastStatus === 503) {
        return {
          ok: false,
          text: 'O modelo Gemini está temporariamente sobrecarregado. Aguarde um instante e envie a pergunta novamente.'
        };
      }

      return {
        ok: false,
        text: 'Não consegui consultar a IA agora. Tente novamente em alguns instantes.'
      };
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim();

    if (!text) {
      return { ok: false, text: 'A IA não retornou uma resposta utilizável. Pode reformular a pergunta?' };
    }

    return { ok: true, text };
  } catch (error) {
    console.error('Falha ao consultar Gemini:', error);
    return {
      ok: false,
      text: 'Não foi possível conectar à IA. Verifique sua internet e tente novamente.'
    };
  }
});

ipcMain.handle('handoff:send', async (_event, dadosTecnicos) => enviarHandoff(dadosTecnicos));
