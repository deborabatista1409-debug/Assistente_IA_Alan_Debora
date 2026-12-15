# Merlin Stead — Assistente de Compatibilidade para Jogos e Emuladores

Projeto integrador da disciplina **Planejamento de Assistentes em IA** (Curso Técnico em Inteligência Artificial · CETAM Maués).

- **Dupla:** Alan e Debora
- **Professor:** Maik Elamide
- **Categoria:** Informativo (principal), com suporte (secundário)
- **Natureza:** Assistente cognitivo conversacional

## O que é o Merlin Stead?
Um assistente em IA criado para ajudar quem gosta de jogar no dia a dia a descobrir rapidamente se um jogo ou emulador vai rodar bem no seu dispositivo, sem precisar perder tempo pesquisando especificações técnicas.

## Documentação do projeto
- [01 — Problema e proposta inicial](docs/01-problema.md)
- [02 — Requisitos, MoSCoW, escopo e critérios de sucesso](docs/02-requisitos.md)
- [03 — Persona conversacional](docs/03-persona.md)
- [04 — Fluxos de conversação e intents](docs/04-fluxos.md)

## Documentação por etapa oficial

- [06 — Tecnologia e modelos de IA](docs/06-tecnologia.md)
- [07 — Integrações, APIs e Webhooks](docs/07-integracoes.md)
- [08 — Interface e jornada do usuário](docs/08-interface.md)
- [09 — Testes e métricas de qualidade](docs/09-testes.md)

Os arquivos anteriores `docs/05-tecnologia.md` e `docs/06-integracoes.md` foram mantidos como versões históricas. Os documentos novos seguem a numeração oficial das aulas analisadas.

## Cronograma de entregas
- **Desafio 01 (07/12):** Planejamento — blueprint inicial, persona, intents, fluxograma e repositório GitHub.
- **Desafio 02 (15/12):** Execução — protótipo funcional, testes, documentação no GitHub e apresentação.

## Estado atual do projeto

> Atualização realizada em 14/12/2026 com base nos PDFs das Aulas 06, 07 e 08 e na decisão de arquitetura Electron + Gemini.

- **Planejamento:** completo e registrado nos documentos da pasta `docs/`.
- **Arquitetura desktop:** estrutura Electron criada em `main.js`, `preload.js` e `package.json`.
- **Interface:** existe uma prévia visual funcional em `ui/index.html` e `ui/teste-interface.html`.
- **Integração Gemini:** validada com teste mínimo em 14/12/2026; modelo `gemini-3.5-flash-lite`, status HTTP `200`.
- **Modelo anterior:** `gemini-2.5-flash` foi substituído porque deixou de estar disponível para novos usuários.
- **Segurança da chave:** `.env` está ignorado pelo Git; `.env.example` contém apenas o formato, sem chave real.
- **API/RAG:** não foi implementada no protótipo atual; consultas externas e dados verificados continuam pendentes.
- **Webhook de handoff:** não foi implementado; a interface não envia dados.
- **LGPD e segurança:** o protótipo solicita somente hardware técnico e não solicita dados pessoais.

### Análise dos anexos

Foram analisados quatro PDFs oficiais disponíveis na pasta local:

1. **Aula 06 — Tecnologias e Modelos de IA:** exige abordagem, plataforma, modelo, comparação por utilidade/custo/riscos/privacidade, canais e mitigação de riscos.
2. **Aula 07 — Integrações, APIs e Webhooks:** exige integrações previstas, primeira integração, dados enviados/recebidos, plano B, segurança e status.
3. **Aula 08 — Interface e Experiência do Usuário:** exige identidade, jornada, telas/protótipo, mensagens, acessibilidade e melhorias previstas.
4. **Aula 09 — Testes, Métricas e Qualidade:** exige pelo menos 15 casos de teste, execução, registros de obtido/status, métricas, problemas encontrados e melhorias aplicadas/pendentes.

### Pendências para fechamento

1. Revogar a chave compartilhada anteriormente e gerar uma chave nova no Google AI Studio.
2. Copiar `.env.example` para `.env` e configurar `GEMINI_API_KEY` sem publicar o arquivo.
3. Implementar ao menos uma base RAG, JSON ou planilha verificável de requisitos.
4. Implementar e testar o webhook de handoff.
5. Criar protótipo navegável no Electron ou Figma e registrar o link/arquivo.
6. Executar os 15 casos previstos em `docs/09-testes.md` e calcular as métricas.
7. Executar testes rápidos de usabilidade, corrigir pelo menos uma falha e repetir um teste de regressão.
8. Preparar prints ou vídeo para o plano B da apresentação.

## Relatório atual — concluído e pendente
- [Relatório atual — concluído e pendente](docs/RELATORIO-ATUAL.md)

## Comandos finais

```powershell
npm run check-env
npm run test-webhook
npm start
```

Ações manualmente externas: revogar/gerar chave Gemini, criar URL no webhook.site, preencher o `.env`, executar testes reais, capturar prints e gravar o Plano B.
