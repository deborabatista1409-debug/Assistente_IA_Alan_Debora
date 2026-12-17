# Tecnologia do assistente

## Abordagem escolhida

Abordagem híbrida: regras locais atendem algumas intenções conhecidas e calculam um resultado demonstrativo para Stardew Valley e GTA V; a API generativa Gemini responde a outras perguntas. A IA não é uma fonte confiável por si só e não deve determinar compatibilidade sem dados verificáveis.

## Plataforma e modelo

| Camada | Escolha e estado real |
| :--- | :--- |
| Plataforma | Aplicativo desktop Windows usando Electron; `main.js`, `preload.js` e `ui/index.html` estão implementados. |
| Interface | HTML, CSS e JavaScript; há respostas locais demonstrativas e chamadas Gemini pelo canal IPC. |
| Modelo | Google Gemini API, configurável por `GEMINI_MODEL`; o padrão no código é `gemini-3.5-flash-lite`. Requer chave em `.env`. |
| Base contextual | `data/requisitos-jogos.json` contém 15 registros e pode ser anexada ao contexto Gemini quando o nome é reconhecido. Não há fontes nem datas de conferência nos registros. |
| Integração | O processo principal do Electron envia requisições HTTPS à API Gemini. A chamada real depende de chave válida, rede, disponibilidade e cotas do provedor. |

Uma chamada neutra de conectividade Gemini respondeu HTTP 200 nesta revisão. Isso confirma acesso ao endpoint, não valida a qualidade das respostas do assistente. O uso continua dependendo de `GEMINI_API_KEY`, rede e disponibilidade do provedor. Alguns fluxos são locais e demonstrativos; a base JSON não é uma referência oficial nem um benchmark factual.

## Comparação das opções

| Critério | Electron + Gemini (selecionada) | Flowise + Ollama (alternativa estudada) | Regras locais |
| :--- | :--- | :--- | :--- |
| Utilidade | Interface desktop já criada; linguagem natural e visão dependem da API | Fluxos visuais e modelo local, com instalação/configuração adicional | Respostas previsíveis para intents e jogos cadastrados |
| Custo | Depende da cota e dos preços do provedor | Sem cobrança por chamada do modelo local; exige recursos do computador | Sem custo de API |
| Privacidade | Texto, hardware e, se enviado, imagem podem ser transmitidos ao Google | Pode manter processamento local, conforme configuração | Processamento local |
| Riscos | Internet, cota, disponibilidade, alucinação e exposição de conteúdo enviado | Desempenho, manutenção e compatibilidade de hardware | Cobertura limitada e dados que podem ficar desatualizados |
| Situação | API chamada pelo processo principal; configuração e conectividade verificadas, qualidade conversacional ainda não avaliada | Não implementada | Ativa na prévia para fluxos limitados |

## Justificativa

Electron reaproveita a interface web e oferece um aplicativo desktop. Gemini foi escolhida para interpretar perguntas abertas sem instalar um modelo em cada computador. Regras locais são preferíveis para comportamentos simples e previsíveis, mas a demonstração de compatibilidade atual cobre somente dois jogos e não compara CPU por benchmark.

As respostas não devem chamar de “oficiais” os requisitos da base JSON: seus 15 registros não têm fonte ou data de verificação. Antes de usar essa base para decisões, validar cada versão do jogo em fonte primária, registrar URL e data e corrigir as entradas divergentes.

## Canais previstos

- Canal implementado: aplicativo desktop Windows com interface de chat Electron.
- Desenvolvimento/inspeção: arquivos HTML locais.
- Não implementados: WhatsApp, Telegram e serviço web publicado.

## Riscos e como reduzir

| Risco | Redução |
| :--- | :--- |
| Requisitos inventados ou desatualizados | Confirmar cada registro em fonte primária, guardar URL/data/versão e diferenciar estimativa de fato confirmado. |
| Alucinação da Gemini | Enviar contexto identificado como não verificado; não delegar à IA o veredito determinístico sem dados comparáveis. |
| Chave exposta | Manter segredo apenas em `.env` local ignorado pelo Git e no processo principal; nunca no renderer. Revogar chaves que já tenham sido compartilhadas. |
| Dados do usuário enviados ao provedor | Avisar sobre processamento externo, minimizar os dados e não enviar dados pessoais desnecessários. |
| Indisponibilidade, latência ou cota | Exibir falha claramente e oferecer apenas respostas locais conhecidas; não transformar falha em resultado de compatibilidade. |
| Segurança do Electron | Manter `contextIsolation: true`, `nodeIntegration: false`, preload restrito e navegação externa controlada. |
