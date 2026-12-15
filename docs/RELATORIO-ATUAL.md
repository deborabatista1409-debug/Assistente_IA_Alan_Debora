# Relatório atual do projeto Merlin Stead

> Atualização: 14/12/2026

## O que já está concluído

- Documentação das etapas do projeto organizada na pasta `docs/`.
- Persona, público, problema, requisitos, MoSCoW e fluxos documentados.
- Interface visual implementada em `ui/index.html` e `ui/teste-interface.html`.
- Estrutura de aplicativo desktop criada com Electron.
- Arquivo principal `main.js`, preload seguro `preload.js` e empacotamento por `package.json` configurados.
- Electron configurado com `contextIsolation` e `nodeIntegration` desativado.
- Integração Gemini configurada pelo processo principal.
- Chave Gemini protegida em arquivo `.env`, ignorado pelo Git.
- Modelo atualizado para `gemini-3.5-flash-lite`.
- Histórico curto da conversa enviado à Gemini.
- Suporte a perguntas abertas, texto e imagens PNG, JPEG e WebP.
- Instruções do Merlin para compatibilidade, emuladores, mercado gamer e visão por imagem.
- Google Search grounding configurado para pesquisas de mercado.
- Regras locais demonstrativas para Stardew Valley, GTA V, emuladores e alternativas leves.
- Respostas de fallback e recusa de pirataria implementadas na demonstração.
- Dados pessoais não são solicitados pela interface.
- Dependências npm instaladas e o código passou em validação básica de sintaxe.
- Aplicativo iniciado com `npm start`.
- Teste mínimo da API Gemini concluído com HTTP 200.

## Refatoração da integração Gemini — 14/12/2026

- Google Search removido das consultas padrão de compatibilidade.
- Pesquisa web ativada somente para intenção explícita de preço ou compra.
- Retry de HTTP 429 com esperas de 2 e 4 segundos implementado.
- Chamada de preço com Search faz fallback sem ferramentas em caso de 429 ou 403.
- Respostas usam temperatura 0.3 e máximo de 800 tokens.
- Erros técnicos são registrados no terminal sem mostrar a API key.
- Chat desabilita input, botão e anexos durante a requisição.
- Imagens são reduzidas no front-end por Canvas para JPEG de até 1024 px e exibidas no balão do usuário.

## Testes já registrados

- HTTP 200 da API Gemini com o modelo configurado.
- Pesquisa web testada; o provedor respondeu HTTP 429 por limite/cota.
- O aplicativo apresentou instabilidade temporária do provedor com HTTP 503 em uma execução.
- O plano B informa indisponibilidade da IA sem expor dados técnicos internos.

Esses resultados não substituem os 15 casos exigidos pela Aula 09.

## O que ainda está pendente

### Integração e dados

- Implementar uma base RAG, JSON ou planilha verificável com requisitos oficiais de jogos.
- Comparar CPU por modelo/benchmark, além de RAM e GPU.
- Solicitar VRAM separadamente para placas dedicadas.
- Implementar cache para reduzir chamadas Gemini e evitar consumo/cotas.
- Registrar fonte, data e loja nas respostas de preços.
- Implementar ou confirmar o webhook real de handoff humano.

### Qualidade e testes

- Executar os 15 casos de teste planejados em `docs/09-testes.md`.
- Preencher resultado obtido e status de cada caso.
- Calcular taxa de acerto e precisão por tipo de pergunta.
- Calcular FCR, fallback, handoff e satisfação.
- Testar alucinação com perguntas fora da base.
- Testar visão com captura de jogo, DxDiag, CPU-Z, caixa de peça e tela de erro.
- Fazer teste de regressão após correções.
- Aplicar pelo menos uma melhoria prioritária e repetir os testes.

### Interface e acessibilidade

- Testar teclado, leitor de tela, zoom e telas pequenas.
- Verificar contraste mínimo de 4,5:1 no nível AA.
- Melhorar rótulos e área de toque dos controles.
- Confirmar o layout final do formulário com campo de imagem.
- Criar protótipo navegável no Figma ou registrar os HTML como protótipo final.

### Entrega do Desafio 02

- Criar vídeo curto ou capturas de tela da demonstração.
- Preparar plano B local caso internet, Gemini ou pesquisa web falhem.
- Registrar resultados e melhorias no GitHub.
- Finalizar apresentação com problema, solução, arquitetura, demonstração, métricas e melhorias.

## Checklist manual externo

1. Revogar a chave Gemini antiga e gerar uma nova no Google AI Studio.
2. Gerar uma URL temporária no webhook.site.
3. Colar a chave e a URL no `.env` local.
4. Executar `npm run check-env`.
5. Executar `npm run test-webhook` e conferir a evidência em `docs/evidencias/teste-webhook.json`.
6. Executar `npm start` e testar os 15 casos reais.
7. Preencher os campos Resultado Obtido e Status em `docs/09-testes.md`.
8. Capturar prints e gravar vídeo curto para Plano B da apresentação.

As implementações automatizadas não dependem das ações externas: RAG local, retries, handoff no código, controles de envio, imagens, scripts e documentação foram preparados.

## Recursos concluídos nesta revisão

- Base local com 15 registros de jogos/emuladores criada em `data/requisitos-jogos.json`.
- Busca RAG local integrada ao prompt da Gemini.
- Canal IPC e função POST de handoff implementados.
- Botões de handoff e atalhos rápidos adicionados à interface principal.
- Scripts `scripts/check-env.js` e `scripts/test-webhook.js` criados.
- Documentação de 15 casos atualizada em `docs/09-testes.md`.

Restam somente testes reais, URL externa do webhook, chave nova e evidências audiovisuais.

## Prioridade recomendada

1. Criar base mínima verificável de jogos.
2. Executar os 15 casos de teste e calcular métricas.
3. Corrigir falhas críticas e repetir testes.
4. Validar o retry de 429/503 em ambiente real.
5. Testar acessibilidade e corrigir problemas encontrados.
6. Preparar protótipo, capturas e apresentação.

## Situação geral

O projeto possui uma base técnica funcional de interface, Electron e Gemini. Os itens mais importantes ainda pendentes são validação dos requisitos técnicos, execução completa dos testes, métricas documentadas e evidências para a apresentação. Os recursos automatizados foram concluídos, restando apenas a execução de testes reais e a coleta de evidências audiovisuais para a apresentação final.
