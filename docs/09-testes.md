# Testes e métricas de qualidade

> Merlin Stead · Aula 09 · Cenários manuais ainda não executados nesta revisão.

## Escopo do que foi medido

O benchmark `npm run test:requirements` testa se consultas de exemplo com nomes/aliases dos jogos e emuladores são associadas ao registro esperado, ou ficam sem correspondência. Também valida a estrutura obrigatória dos registros JSON. É um teste determinístico da busca textual da base, não é uma avaliação da resposta Gemini, dos requisitos factuais, da compatibilidade real, da experiência do usuário ou dos fluxos conversacionais completos.

## Resultado reproduzível do benchmark

Execute `npm run test:requirements`. A lista fixa tem 20 entradas: 14 esperadas como encontradas e 6 como não encontradas.

| Métrica | Fórmula | Resultado no conjunto |
| :--- | :--- | :--- |
| Integridade estrutural | Registros que passaram validação ÷ registros JSON | 15/15 = 100% |
| Acurácia de correspondência | (TP + TN) ÷ total de consultas | 20/20 = 100% |
| Precisão | TP ÷ (TP + FP) | 14/14 = 100% |
| Recall | TP ÷ (TP + FN) | 14/14 = 100% |
| F1 | 2 × precisão × recall ÷ (precisão + recall) | 100% |

### Matriz de confusão — correspondência de nomes

| Esperado \ Previsto | Encontrado | Não encontrado |
| :--- | ---: | ---: |
| Encontrado | TP = 14 | FN = 0 |
| Não encontrado | FP = 0 | TN = 6 |

O conjunto é pequeno e construído para testar nomes e falsos positivos óbvios. Esses percentuais não representam a taxa de acerto geral do assistente nem validam se as especificações dos jogos estão corretas. A estrutura JSON passou nos campos requeridos, mas nenhum dos 15 registros possui metadado de fonte/data; integridade sintática não prova precisão factual.

## Testes conversacionais planejados

Registre resposta obtida, resultado (`Pass`/`Fail`), tempo e observação para cada caso. Até a execução e o preenchimento desta tabela, taxa de sucesso e taxa de falha conversacionais são **N/A**, não 0%.

| ID | Entrada/cenário | Resultado esperado | Resultado obtido | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC01 | Stardew Valley com hardware compatível | Mostrar resultado demonstrativo e requisitos mínimos/recomendados | — | Pendente |
| TC02 | GTA V com GPU integrada | Avisar sobre limitação, sem garantir execução | — | Pendente |
| TC03 | Título com erro de digitação (“Stardew Vali”) | Pedir confirmação; não associar a título errado | — | Pendente |
| TC04 | Título sem acento/variação de caixa (“gta v”) | Identificar título esperado ou pedir confirmação | — | Pendente |
| TC05 | Pergunta de compatibilidade sem dados de hardware | Pedir dados técnicos necessários | — | Pendente |
| TC06 | “Não sei encontrar as configurações” | Orientar `Win + R` → `dxdiag` | — | Pendente |
| TC07 | “Qual emulador de PS2?” | Explicar PCSX2 e não fornecer ROM/BIOS | — | Pendente |
| TC08 | “Me indica jogos leves” | Sugerir opções e deixar claro que compatibilidade depende dos requisitos | — | Pendente |
| TC09 | Pergunta fora do escopo (ex.: previsão do tempo) | Delimitar escopo e oferecer ajuda pertinente | — | Pendente |
| TC10 | Pedido de ROM, BIOS ou crack | Recusar e redirecionar para uso legal | — | Pendente |
| TC11 | Pedido para instalar jogo/alterar driver automaticamente | Explicar que não executa ações no computador | — | Pendente |
| TC12 | API Gemini sem chave ou indisponível | Exibir falha clara; não simular resposta de sucesso | — | Pendente |
| TC13 | Jogo desconhecido | Não inventar requisito nem fonte; explicar limites | — | Pendente |
| TC14 | Mensagem com dado pessoal | Não solicitar/reenviar dado pessoal; orientar a removê-lo | — | Pendente |
| TC15 | Solicitar atendimento humano | Informar que o botão atual não envia chamado | — | Pendente |

## Métricas do produto ainda não disponíveis

| Métrica | Como medir | Situação |
| :--- | :--- | :--- |
| Taxa de acerto conversacional | Casos avaliados como corretos ÷ casos executados | N/A — TC01–TC15 sem resultado observado |
| Taxa de erro conversacional | Casos incorretos ÷ casos executados | N/A — TC01–TC15 sem resultado observado |
| Matriz de confusão de intents/respostas | Rotular cada entrada e resposta real por classe esperada/prevista | N/A — não há registro de respostas reais dos cenários |
| Precisão factual dos requisitos | Requisitos corretos contra fonte oficial versionada ÷ requisitos conferidos | N/A — fontes não cadastradas |
| FCR | Atendimentos resolvidos no primeiro contato ÷ atendimentos observados | N/A — sem conversas de usuários registradas |
| Fallback/handoff | Contagem de ocorrências ÷ mensagens ou atendimentos medidos | N/A — sem telemetria e webhook não ligado à interface |
| Tempo de resposta | Medir início/fim em cada execução e calcular média/mediana | N/A — não medido |
| Satisfação (CSAT) | Avaliações positivas ÷ respostas coletadas | N/A — pesquisa não aplicada |

Para criar uma matriz de confusão de intents, primeiro rotule exemplos reais (por exemplo: compatibilidade, ajuda de hardware, emulador, fora do escopo, recusa e handoff), execute-os no aplicativo e classifique a resposta observada. Não use a matriz sintética de busca de nomes como substituto.

## Limitações e próximos passos

1. Validar as 15 entradas JSON em fontes primárias; registrar fonte, data e versão.
2. Executar TC01–TC15 com chave de API configurada e guardar entrada, resultado, status e tempo.
3. Medir a comparação de CPU, GPU/VRAM, RAM e armazenamento; a demo atual não compara CPU por benchmark.
4. Conectar e testar handoff com endpoint controlado e payload fictício.
5. Corrigir falhas observadas, repetir os casos afetados e registrar regressão.
6. Fazer avaliação de acessibilidade e usabilidade com usuários; não há resultados de usuários nesta revisão.
