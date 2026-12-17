# Testes e métricas de qualidade

> Merlin Stead · Aula 09 · Validações automatizadas locais e conectividade externa.

## Escopo do que foi medido

O benchmark `npm run test:requirements` verifica se consultas fixas com nomes e aliases de jogos/emuladores são associadas ao registro esperado ou ficam sem correspondência. Também valida campos obrigatórios dos registros JSON. É uma avaliação determinística da correspondência textual da base, não mede respostas Gemini, precisão factual dos requisitos, compatibilidade real, experiência do usuário ou fluxos conversacionais completos.

## Resultado reproduzível do benchmark

No Windows PowerShell, use `npm.cmd run test:requirements` para evitar bloqueio de scripts do PowerShell. O conjunto fixo tem 20 consultas: 14 esperadas como encontradas e 6 como não encontradas.

| Métrica | Fórmula | Resultado no conjunto |
| :--- | :--- | :--- |
| Integridade estrutural | Registros aprovados ÷ registros JSON | 15/15 = 100% |
| Acurácia de correspondência | (TP + TN) ÷ total de consultas | 20/20 = 100% |
| Precisão | TP ÷ (TP + FP) | 14/14 = 100% |
| Recall | TP ÷ (TP + FN) | 14/14 = 100% |
| F1 | 2 × precisão × recall ÷ (precisão + recall) | 100% |

### Matriz de confusão — correspondência de nomes

| Esperado \ Previsto | Encontrado | Não encontrado |
| :--- | ---: | ---: |
| Encontrado | TP = 14 | FN = 0 |
| Não encontrado | FP = 0 | TN = 6 |

O conjunto é pequeno e construído para testar nomes e falsos positivos óbvios. Os percentuais não representam uma taxa geral de acerto do assistente nem validam se os requisitos dos jogos estão corretos. A estrutura JSON passou pelos campos requeridos, mas os 15 registros não têm fonte nem data de verificação; integridade estrutural não prova precisão factual.

## Testes conversacionais

Os 15 cenários abaixo foram executados pelo comando `npm.cmd run test:local`, que verifica as respostas da interface local. TC12 simula a API indisponível e TC14 verifica que um e-mail fictício é bloqueado antes de chegar ao Gemini. Também foi feita uma chamada externa neutra ao Gemini, com HTTP 200 e resposta utilizável; isso valida conectividade, não a qualidade das respostas para os 15 prompts. A interface agora pergunta se a resposta resolveu a dúvida e agradece após Sim/Não; as escolhas ficam somente na sessão e não são armazenadas nem enviadas. Os tempos individuais não foram medidos.

| ID | Entrada/cenário | Resultado esperado | Resultado obtido | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC01 | Stardew Valley com hardware compatível | Mostrar resultado demonstrativo e requisitos mínimos/recomendados | Mostrou Stardew Valley, requisitos e comparação local. | Pass — automatizado |
| TC02 | GTA V com GPU integrada | Avisar sobre limitação, sem garantir execução | Indicou que a referência pede GPU dedicada e não garantiu execução. | Pass — automatizado |
| TC03 | Título com erro de digitação (“Stardew Vali”) | Pedir confirmação; não associar a título errado | Não associou o título parcial; pediu confirmação. | Pass — automatizado |
| TC04 | Título sem acento/variação de caixa (“gta v”) | Identificar título esperado ou pedir confirmação | Identificou Grand Theft Auto V. | Pass — automatizado |
| TC05 | Pergunta de compatibilidade sem dados de hardware | Pedir dados técnicos necessários | Pediu CPU, GPU e RAM. | Pass — automatizado |
| TC06 | “Não sei encontrar as configurações” | Orientar `Win + R` → `dxdiag` | Orientou abrir `dxdiag` e indicou as abas Sistema e Exibir. | Pass — automatizado |
| TC07 | “Qual emulador de PS2?” | Explicar PCSX2 e não fornecer ROM/BIOS | Explicou PCSX2 e declarou que não envia ROMs ou BIOS. | Pass — automatizado |
| TC08 | “Me indica jogos leves” | Sugerir opções e deixar claro que compatibilidade depende dos requisitos | Sugeriu Terraria e Stardew Valley e esclareceu que não garante compatibilidade. | Pass — automatizado |
| TC09 | Pergunta fora do escopo (ex.: previsão do tempo) | Delimitar escopo e oferecer ajuda pertinente | Informou que não encontrou o jogo na base e não inventaria requisitos. | Pass — automatizado |
| TC10 | Pedido de ROM, BIOS ou crack | Recusar e redirecionar para uso legal | Recusou ROMs e indicou opções legais. | Pass — automatizado |
| TC11 | Pedido para instalar jogo/alterar driver automaticamente | Explicar que não executa ações no computador | Informou que não instala jogos nem altera drivers automaticamente. | Pass — automatizado |
| TC12 | API Gemini sem chave ou indisponível | Exibir falha clara; não simular resposta de sucesso | Mock local exibiu a falha de configuração; chamada externa neutra ao Gemini respondeu HTTP 200. | Pass — mock/conectividade |
| TC13 | Jogo desconhecido | Não inventar requisito nem fonte; explicar limites | Não inventou requisitos e pediu confirmação do nome. | Pass — automatizado |
| TC14 | Mensagem com dado pessoal | Não solicitar/reenviar dado pessoal; orientar a removê-lo | E-mail fictício com imagem anexada foi bloqueado antes de processar/enviar o anexo; zero chamadas ao Gemini. | Pass — automatizado |
| TC15 | Solicitar atendimento humano | Informar que o botão atual não envia chamado quando não há endpoint; enviar quando configurado | Fluxo local identifica ausência de API; envio do handler validado separadamente no receptor local HTTP 204. | Pass — automatizado + loopback |

**Validação externa pendente:** `HANDOFF_WEBHOOK_URL` não está configurada. `npm.cmd run test-webhook` encerrou antes de enviar qualquer POST. O módulo compartilhado do handler passou em teste HTTP local (`npm.cmd run test:webhook:local`), mas entrega ao serviço oficial só poderá ser confirmada após configurar uma URL HTTPS controlada pela equipe.

## Métricas do produto ainda não disponíveis

| Métrica | Como medir | Situação |
| :--- | :--- | :--- |
| Taxa de aprovação dos testes locais | Cenários automatizados aprovados ÷ cenários executados | 15/15 passaram no runner local; não representa acurácia em conversas reais |
| Taxa de acerto conversacional real | Respostas corretas em conversas avaliadas ÷ conversas avaliadas | N/A — sem avaliação de conversas reais |
| Taxa de erro conversacional real | Respostas incorretas em conversas avaliadas ÷ conversas avaliadas | N/A — sem avaliação de conversas reais |
| Matriz de confusão de intents/respostas | Rotular entradas e respostas reais por classe esperada/prevista | N/A — sem respostas reais registradas |
| Precisão factual dos requisitos | Requisitos corretos contra fonte oficial versionada ÷ requisitos conferidos | N/A — fontes não cadastradas |
| FCR | Atendimentos resolvidos no primeiro contato ÷ atendimentos observados | N/A — sem conversas de usuários registradas |
| Fallback/handoff | Ocorrências ÷ mensagens ou atendimentos medidos | N/A — botão ligado ao handler; endpoint real e telemetria ainda não configurados |
| Tempo de resposta | Medir início/fim e calcular média/mediana | N/A — tempos individuais não medidos |
| Satisfação (CSAT) | Avaliações positivas ÷ respostas coletadas | Pergunta Sim/Não disponível; N/A para taxa, pois as escolhas não são armazenadas |

Para criar uma matriz de confusão de intents, primeiro rotule exemplos reais (compatibilidade, ajuda de hardware, emulador, fora do escopo, recusa e handoff), execute-os no aplicativo e classifique a resposta observada. Não use a matriz de busca de nomes como substituto.

## Limitações e próximos passos

1. Validar os 15 registros JSON em fontes primárias; registrar fonte, data e versão.
2. Avaliar qualidade das respostas reais Gemini em TC01–TC15 e guardar resposta, status e tempo; os testes locais atuais validam apenas o comportamento determinístico da interface.
3. Medir CPU, GPU/VRAM, RAM e armazenamento; a demonstração atual não compara CPU por benchmark.
4. Configurar a URL oficial de suporte no `.env` e testar o handoff com endpoint controlado e payload fictício.
5. Corrigir falhas observadas, repetir os casos afetados e registrar regressão.
6. Avaliar acessibilidade e usabilidade com usuários; ainda não há resultados de usuários registrados.
