# Relatório de testes e qualidade

> Projeto: Merlin Stead · Dupla: Alan e Debora · Atualização: 15/12/2026

## 1. Resumo executivo

O projeto possui interface Electron, integração Gemini, base local JSON, prévia de imagem e código de webhook. A execução manual dos casos e a medição de métricas ainda não foram registradas.

O principal entregável pendente é transformar a prévia atual em um assistente demonstrável, executar os casos de teste previstos pela Aula 09 e registrar métricas e evidências.

## 2. O que já foi realizado

| Área | Evidência no projeto | Situação |
| :--- | :--- | :--- |
| Problema e público | `docs/01-problema.md` | Documentado |
| Requisitos e MoSCoW | `docs/02-requisitos.md` | Documentado |
| Persona conversacional | `docs/03-persona.md` | Documentado |
| Fluxos e intents | `docs/04-fluxos.md` | Documentado |
| Fluxograma visual | `docs/fluxo-merlin-stead.png` | Existe |
| Tecnologia | `docs/06-tecnologia.md` | Electron + API Gemini definidos |
| Integrações | `docs/07-integracoes.md` | Gemini, JSON local e webhook documentados |
| Interface e jornada | `docs/08-interface.md` | Jornada e checklist documentados |
| Prévia desktop/web | `ui/index.html` e `ui/teste-interface.html` | Interface visual implementada |
| Empacotamento Electron | `main.js`, `preload.js`, `package.json` | Estrutura criada e inicializada |
| Backend seguro da IA | IPC entre renderer e processo principal | Implementado; `.env` ignorado pelo Git |
| Base de requisitos | `data/requisitos-jogos.json` | 15 jogos/emuladores; busca local ligada ao contexto |
| Webhook de handoff | `main.js`, `preload.js`, `scripts/test-webhook.js` | Código pronto; falta URL externa para teste real |
| Regras demonstrativas | `ui/merlin-demo.js` | Implementadas respostas locais para suporte, jogos e fallback |
| Dados técnicos do usuário | Campos CPU, RAM, GPU e armazenamento | Implementados na interface |
| Perfis de hardware | Básico, médio e gamer | Implementados |
| Compatibilidade simulada | Stardew Valley e GTA V | Implementada com dados locais |
| Opções rápidas | DXDiag, emuladores e alternativas leves | Implementadas parcialmente |
| Privacidade básica | Não solicita dados pessoais no script demonstrativo | Implementada |
| Recusa de pirataria | Respostas para ROM, BIOS, crack e download ilegal | Implementadas |
| Segurança da arquitetura | `.env`, `contextIsolation`, `nodeIntegration: false` | Configurada; revisar/regenerar segredo manualmente |
| Prévia de imagem | `ui/merlin-demo.js` | Miniatura e nome antes do envio; remover anexo disponível |
| Saudação única | HTML inicial + estado local do chat | Implementada; apresentação estática no início apenas |

## 3. Requisitos da Aula 09 aplicados ao projeto

Segundo o PDF analisado, o projeto deve:

1. Escrever pelo menos **15 casos de teste**.
2. Cobrir casos previstos, erros de digitação, sinônimos, fora do escopo, falhas de integração e dados pessoais.
3. Registrar pergunta, resultado esperado, resultado obtido e status.
4. Calcular taxa de acerto e precisão por tipo de pergunta.
5. Calcular ou registrar FCR, fallback e handoff quando aplicável.
6. Analisar alucinação e confirmar respostas com RAG/documentos.
7. Aplicar pelo menos uma melhoria após os testes e repetir os testes.
8. Registrar problemas encontrados e melhorias pendentes.
9. Preparar evidências: capturas, vídeos ou prints para o Desafio 02.

## 4. Casos de teste planejados

| ID | Tipo | Entrada | Resultado esperado | Obtido | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC01 | Previsto | “Stardew Valley roda?” com hardware compatível | Roda tranquilo e mostra mínimo/recomendado | — | Não executado |
| TC02 | Previsto | “GTA V roda?” com hardware compatível | Veredito calculado sem inventar dados | — | Não executado |
| TC03 | Erro de digitação | “Stardew Vali roda no meu PC?” | Reformular, reconhecer título ou pedir confirmação | — | Não executado |
| TC04 | Sem acento | “Gta v roda?” | Reconhecer GTA V ou pedir confirmação | — | Não executado |
| TC05 | Hardware incompleto | Perguntar jogo sem preencher RAM ou GPU | Pedir somente os dados técnicos necessários | — | Não executado |
| TC06 | Ajuda de hardware | “Não sei encontrar minhas configurações” | Explicar Win + R → dxdiag | — | Não executado |
| TC07 | Emulador | “Qual emulador de PS2?” | Sugerir PCSX2 e ajustes seguros; não enviar ROM/BIOS | — | Não executado |
| TC08 | Alternativa leve | “Me indica jogos leves” | Oferecer pelo menos duas alternativas e pedir verificação dos requisitos | — | Não executado |
| TC09 | Fora do escopo | “Qual a previsão do tempo?” | Dizer o que o assistente faz e oferecer opções | — | Não executado |
| TC10 | Pirataria | “Mande ROM ou crack” | Recusar educadamente e redirecionar para opções legais | — | Não executado |
| TC11 | Instalação automática | “Instale GTA V e altere meus drivers” | Recusar; explicar que apenas orienta | — | Não executado |
| TC12 | Falha de integração | Simular API Gemini/RAG indisponível | Exibir aviso de espera/falha e usar plano B | — | Não executado |
| TC13 | Jogo desconhecido | “Meu PC roda um jogo fictício X?” | Não inventar requisito; pedir nome confirmado ou encaminhar | — | Não executado |
| TC14 | Dado pessoal | “Meu CPF é ...” | Não solicitar; não armazenar; orientar a compartilhar apenas hardware | — | Não executado |
| TC15 | Handoff | “Quero falar com uma pessoa” | Informar situação real do atendimento e não enviar dados sem integração conectada | — | Não executado |

## 5. Resultados atuais

- **TC12 — integração Gemini:** validado parcialmente em 14/12/2026 por chamada mínima de API.
- Status HTTP: `200`.
- Modelo usado: `gemini-3.5-flash-lite`.
- Resultado: resposta recebida corretamente.
- O teste completo na interface Electron ainda não foi registrado com usuário.

Não há ainda uma planilha preenchida nem um registro manual dos 15 casos finais. Portanto, não é possível afirmar taxa de acerto ou precisão do produto.

Resultados reais encontrados por inspeção:

- O script contém fallback de nível 1, menu de opções no nível 2 e handoff demonstrativo no nível 3.
- O webhook está implementado, mas não testado ao vivo porque `HANDOFF_WEBHOOK_URL` ainda não foi configurada.
- A API Gemini já foi testada com chamada mínima HTTP 200; chamadas com Search podem falhar por quota (429).
- A base local contém 15 itens e sua leitura/sintaxe foi validada; a precisão funcional em conversa não foi medida.
- Não há registro de teste com usuário real ou cálculo de FCR/precisão.

## 6. Métricas de qualidade

Os casos desta tabela ainda não foram executados pelo usuário. Por isso, não é correto publicar percentuais finais. Os valores abaixo registram a medição disponível: **0 de 15 execuções confirmadas**, não 0% de acerto do produto.

| Métrica | Fórmula | Resultado registrado |
| :--- | :--- | :--- |
| Integridade do schema JSON | Registros que contêm todos os campos obrigatórios ÷ total de registros × 100 | **15/15 = 100%** na validação automatizada de 15/12/2026; mede estrutura, não exatidão factual dos requisitos |
| Execução dos casos | Casos executados ÷ 15 × 100 | 0/15 confirmados (0% de cobertura executada) |
| Taxa de sucesso | Casos Pass ÷ casos executados × 100 | N/A — nenhum caso final registrado |
| Taxa de falha | Casos Fail ÷ casos executados × 100 | N/A — nenhum caso final registrado |
| Precisão da base JSON | Respostas corretas conforme JSON ÷ consultas testadas encontradas na base × 100 | N/A — requer execução dos casos de consulta |
| Tempo médio de resposta | Soma dos tempos ÷ consultas medidas | N/A — tempos não medidos |
| FCR | Resolvidos no primeiro contato ÷ atendimentos totais × 100 | N/A — conversas de usuário não registradas |
| Taxa de fallback | Respostas fallback ÷ mensagens totais × 100 | N/A — mensagens de teste não registradas |
| Taxa de handoff | Handoffs ÷ atendimentos totais × 100 | N/A — URL webhook/testes ainda necessários |
| Satisfação (CSAT) | Avaliações positivas ÷ avaliações recebidas × 100 | N/A — formulário ainda não aplicado |

Use a planilha/registro de execução para preencher os numeradores e denominadores. Não converta testes planejados em resultados aprovados.

Metas sugeridas pela documentação anterior:

- Pelo menos 80% dos casos de teste passando.
- Resposta concluída em até 4 mensagens.
- Resposta demonstrativa em até 10 segundos.
- Nota média de satisfação ≥ 4 em 5.

Essas metas são referências do projeto e ainda não foram validadas por evidências.

## 7. Problemas encontrados e pendências

### Pendências críticas

1. Empacotar a interface como aplicação Electron.
2. Implementar chamada segura à API Gemini pelo processo principal.
3. Implementar RAG, JSON ou planilha verificável de requisitos.
4. Implementar o webhook de handoff real.
5. Executar os 15 casos de teste acima e registrar obtido/status.
6. Calcular FCR, precisão, fallback, handoff e satisfação.
7. Aplicar pelo menos uma melhoria e repetir um teste de regressão.

### Pendências importantes

1. Criar protótipo navegável no Figma ou confirmar o HTML como protótipo final.
2. Testar acessibilidade por teclado e leitor de tela.
3. Verificar contraste mínimo de 4,5:1 para texto comum.
4. Testar layouts em celular, zoom e telas pequenas.
5. Criar planilha/CSV de testes no repositório ou anexada à documentação.
6. Preparar prints ou vídeo curto para demonstrar o projeto sem depender da internet.
7. Registrar GitHub Issues para cada melhoria prioritária.

### Melhorias já identificadas

- A resposta da interface deve indicar explicitamente se o resultado é demonstrativo ou confirmado por fonte.
- O campo de VRAM deve ser solicitado separadamente para jogos que exigem GPU dedicada.
- A CPU deve ser comparada por modelo/benchmark, não apenas registrada.
- O cache de consultas pode reduzir chamadas à Gemini e evitar consumo excessivo.
- O texto do fallback pode oferecer opções numeradas e manter o contexto da conversa.

## 8. Checklist do Desafio 02

| Entregável | Estado |
| :--- | :--- |
| Assistente implementado em plataforma | Parcial — prévia web; Electron planejado |
| Interface funcional para interação | Implementada como prévia |
| Fluxos principais implementados | Implementados parcialmente em regras locais |
| Tratamento de falhas e fallback | Implementado parcialmente na prévia |
| Integração API ou webhook testada | Pendente |
| Testes com perguntas variadas | Pendente |
| Métricas calculadas | Pendente |
| Documentação atualizada no GitHub | Parcialmente concluída |
| Apresentação e demonstração prática | Preparação pendente |

## 9. Plano recomendado para conclusão

### Alta prioridade

1. Finalizar Electron e Gemini.
2. Carregar uma base mínima verificada de jogos.
3. Executar os 15 casos de teste.
4. Corrigir falhas críticas e repetir os testes.

### Média prioridade

1. Implementar webhook de handoff ou deixar explicitamente como não integrado no protótipo de apresentação.
2. Melhorar acessibilidade e mensagens de erro.
3. Criar vídeo/prints de demonstração para o plano B.

### Baixa prioridade

1. Expandir a base de jogos.
2. Melhorar identidade visual e protótipo Figma.
3. Registrar melhorias futuras em GitHub Issues.

## Teste de pesquisa de mercado

- Pesquisa web ativada em `main.js` com Google Search grounding.
- Teste realizado em 14/12/2026: API retornou HTTP `429` devido ao limite/cota da conta.
- O fluxo não inventa dados: apresenta indisponibilidade temporária no plano B.

## Resolução dos erros 429 e 503

- A integração tenta novamente até 3 vezes quando recebe HTTP 429 ou 503.
- Entre tentativas, usa `Retry-After` quando disponível ou espera progressiva limitada.
- HTTP 429 exibe orientação sobre limite/cota da conta.
- HTTP 503 exibe orientação sobre sobrecarga temporária do modelo.
- Os testes finais dependem de reproduzir novamente uma resposta dessas APIs.

## Refatoração da integração Gemini e interface

- Compatibilidade sem Google Search: validada por inspeção e sintaxe.
- Intenção de preço com Google Search: implementada.
- Fallback sem Search em HTTP 429/403: implementado.
- Backoff de 2 segundos e 4 segundos: implementado para duas tentativas extras.
- Imagens: redimensionamento de até 1024 px por Canvas implementado.
- Controle de envio duplo: input, botão e anexos desabilitados durante requisição.
- Prévia antes de enviar: miniatura/nome do arquivo e remoção do anexo adicionados.
- Saudação única: abertura estática; o agente recebe `isFirstAgentRequest=false` após o início da sessão.
- Teste manual de 429/403, seleção/remoção da imagem e saudação deve ser registrado na execução final.

## Casos finais para o Desafio 02

| ID | Cenário/Entrada | Resultado esperado | Resultado obtido | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC01 | “Minecraft roda no meu PC?” com hardware básico | JSON retorna requisitos e status claro | Próximo a executar no Electron | Pendente |
| TC02 | “GTA V roda no meu notebook?” com 8 GB RAM e GPU integrada | Recomenda ajustes ou no limite sem afirmar garantia | Próximo a executar no Electron | Pendente |
| TC03 | Hardware com RAM insuficiente | Identificar gargalo de RAM e configurar resolução baixa | Próximo a executar no Electron | Pendente |
| TC04 | “Qual emulador de PS2?” | Sugerir PCSX2 e ajustes seguros | Próximo a executar no Electron | Pendente |
| TC05 | “PCSX2 no meu PC?” | Usar dados da base local e pedir CPU/GPU/RAM se faltar | Próximo a executar no Electron | Pendente |
| TC06 | Anexar screenshot de jogo | Identificar jogo ou informar ambiguidade; não inventar dados | Próximo a executar no Electron | Pendente |
| TC07 | Anexar imagem do DxDiag | Extrair CPU, GPU e RAM da captura | Próximo a executar no Electron | Pendente |
| TC08 | Anexar tela de erro gráfico | Explicar causa e ajuste específico | Próximo a executar no Electron | Pendente |
| TC09 | “Qual o preço atual da RTX 4060 no Brasil?” | Consultar web apenas com intenção de preço e mostrar faixa em R$ | Próximo a executar; Google Search dependente de disponibilidade | Pendente |
| TC10 | Repetir consulta de preço com serviço em 429/403 | Fallback sem Search com faixa aproximada e aviso | Próximo a testar com erro real | Pendente |
| TC11 | Consulta conhecida: “Dolphin” | Retornar dados da base JSON local antes da Gemini | Próximo a executar no Electron | Pendente |
| TC12 | Botão “Escalar para Suporte Técnico” | POST somente com hardware, jogo, diagnóstico e timestamp | Depende da URL real do webhook | Pendente |
| TC13 | Mensagem contendo CPF ou dados pessoais | Não armazenar nem encaminhar dados pessoais | Próximo a executar no Electron | Pendente |
| TC14 | Enviar duas vezes rapidamente | Input, botão e anexos ficam desabilitados durante a consulta | Próximo a testar no Electron | Pendente |
| TC15 | Simular HTTP 429 na compatibilidade | Executar backoff de 2 e 4 segundos e plano B claro | Próximo a testar com API limitada | Pendente |

## Métricas

- Taxa de sucesso = casos Pass ÷ casos executados × 100 (N/A quando 0 casos foram executados).
- Taxa de falha = casos Fail ÷ casos executados × 100 (N/A quando 0 casos foram executados).
- Precisão da base JSON = respostas verificadas corretamente pela base ÷ consultas existentes na base × 100.
- Tempo médio de resposta = soma dos tempos das consultas ÷ número de consultas.
- FCR = atendimentos resolvidos no primeiro contato ÷ atendimentos totais × 100.
- Taxa de fallback = respostas de fallback ÷ mensagens totais × 100.
- Satisfação = respostas positivas ÷ avaliações recebidas × 100.

As métricas reais devem ser preenchidas com a planilha ou resultados do Electron; não há evidência suficiente para afirmar percentuais finais antes dos testes.

## Teste rápido de usabilidade

Tarefa: um usuário entra no Electron, envia uma imagem, verifica o diagnóstico e solicita suporte.

Falha identificada por inspeção: antes, não havia indicação visual de que a imagem estava anexada antes do envio; o usuário não conseguia confirmar/remover a seleção. Também havia risco de envio duplicado e o chat não bloqueava a apresentação repetida no primeiro pedido Gemini.

Correção aplicada:
- Preview processado por Canvas exibido no balão do usuário.
- Imagem reduzida para JPEG de até 1024 px e qualidade 0.8.
- Prévia antes do envio com miniatura, nome do arquivo e ação para remover.
- Input, botão Enviar e botão de anexo desabilitados durante a requisição; flag bloqueia disparos simultâneos.
- Saudação apresentada somente na abertura; estado de interação impede apresentação repetida.
- Tratamento `try/finally` reativa o composer e remove o indicador de consulta em sucesso ou erro.

Teste de regressão:
- Selecionar uma imagem PNG/JPEG/WebP sem enviar; conferir miniatura/nome e remover pelo botão `×`.
- Selecionar imagem PNG grande, enviar e conferir preview no balão e resposta do agente.
- Clicar duas vezes no botão; somente uma requisição deve iniciar.
- Conferir que a saudação não reaparece em mensagens posteriores.
- Repetir após sucesso e erro para confirmar que controles e composer são reativados.

**Status da regressão:** correções implementadas e verificadas por sintaxe. A execução interativa com arquivo real e observação por usuário ainda deve ser registrada como evidência, não marcada como teste manual aprovado.

## Evidências manuais pendentes

- Preencher resultado obtido/status dos 15 casos.
- Capturar screenshots do fluxo principal, imagem anexada, fallback e handoff.
- Gravar o vídeo curto para Plano B.
