# Estado atual do Merlin Stead

> Revisão: 16/12/2026

## Concluído no repositório

- Aplicação desktop Electron com interface HTML/CSS/JavaScript.
- Preload com IPC limitado; `contextIsolation` habilitado e `nodeIntegration` desabilitado.
- Chamada Gemini no processo principal, com chave lida do ambiente e modelo configurável.
- Electron 45.8.x instalado, conforme versão indicada no README.
- Respostas locais demonstrativas para dois jogos e alguns intents.
- Base JSON com 15 registros, usada como contexto opcional na chamada Gemini.
- Handler de webhook e script para teste externo.
- Botão de handoff conectado ao handler; configuração de endpoint HTTPS oficial permanece necessária para entrega externa.
- Pergunta Sim/Não de satisfação após respostas, sem persistir ou transmitir as escolhas.
- Documentação das etapas 06 a 09, instalação e comando de benchmark.

## Validações e resultados

- No PowerShell, use `npm.cmd run test:requirements`: o benchmark verifica estrutura do JSON e correspondência de nomes/aliases. Consulte amostra, fórmulas e limite da métrica em `docs/09-testes.md`.
- A métrica do benchmark não mede acerto factual da IA nem compatibilidade real.
- `npm.cmd run test:local` aprova 15/15 cenários, a regressão do anexo e a interação local de satisfação; isso não mede qualidade de conversas reais.
- `npm.cmd run test:webhook:local` confirma o payload via receptor loopback (HTTP 204) e bloqueia endpoints remotos sem HTTPS; o serviço oficial não foi testado por falta de URL configurada.
- O benchmark registra 15/15 registros válidos e 20/20 correspondências, apenas para o conjunto fixo de nomes/aliases.
- Os 15 registros JSON não têm URL de fonte nem data de verificação.
- A integração Gemini está implementada e requer `GEMINI_API_KEY`; uma chamada neutra de conectividade respondeu HTTP 200, sem avaliar a qualidade geral do assistente.

## Aderência às etapas 06–09

| Aula | Estrutura/conteúdo | Avaliação |
| :--- | :--- | :--- |
| 06 — Tecnologia | Abordagem, plataforma/modelo, comparação, justificativa, canais e riscos estão documentados em `docs/06-tecnologia.md`. | Integração implementada; teste Gemini ao vivo e validação das fontes da base ainda pendentes. |
| 07 — Integrações | Integrações, primeira etapa, dados enviados/recebidos, plano B, segurança e status em `docs/07-integracoes.md`. | Botão conectado; endpoint externo oficial ainda precisa ser configurado e validado. |
| 08 — UI/UX | Identidade, jornada, telas, mensagens e acessibilidade descritas em `docs/08-interface.md`. | Documentação presente; não há protótipo Figma nem teste de usabilidade registrado. |
| 09 — Testes | 15 cenários automatizados locais e métricas em `docs/09-testes.md`, além de benchmark executável com matriz para correspondência de nomes. | Cenários locais e benchmark executados; qualidade de conversa real, precisão factual e entrega ao endpoint oficial ainda pendentes. |

## Para executar

Veja [README.md](../README.md): exige Windows 10 ou superior, Node.js 22.12.0 ou mais recente e npm. No PowerShell, use `npm.cmd ci`, copie `.env.example` para `.env`, configure `GEMINI_API_KEY` sem compartilhar nem versionar o arquivo e execute `npm.cmd start`.

## Próximas ações prioritárias

1. Conferir os dados JSON em fontes oficiais, registrando fonte/data/versão.
2. Avaliar respostas Gemini reais para TC01–TC15 e registrar resultados e tempos em `docs/09-testes.md`.
3. Medir a qualidade das respostas, latência e resultados por tipo de intent.
4. Configurar e testar o handoff somente com endpoint HTTPS de teste sob controle da dupla.
5. Testar acessibilidade, usabilidade e regressão; guardar evidências reais.
