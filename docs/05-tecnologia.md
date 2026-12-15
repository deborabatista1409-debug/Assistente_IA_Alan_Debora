# Tecnologia do assistente

> **Projeto:** Merlin Stead · **Dupla:** Alan e Debora · **Canal único:** Chat web (navegador)

## Abordagem escolhida
- **Abordagem:** **Híbrida** (Regras + NLU/Intents + IA Generativa com base de conhecimento / RAG).
- **Como funciona no Merlin Stead:**
  - **Regras e fluxos:** controlam o caminho principal (coleta de CPU, RAM, GPU e armazenamento), menus de opção, guia `dxdiag`, fallback em níveis e handoff para humano.
  - **IA generativa (LLM) com limites e RAG:** interpreta frases livres do usuário em linguagem natural, consulta a base de requisitos de jogos/emuladores e gera explicações didáticas sobre gargalos, ajustes gráficos e alternativas leves.

---

## Plataforma e modelo
- **Plataforma de construção:** **Flowise** em execução local (Node.js), permitindo criar fluxos visuais de conversa e agentes, conectar ferramentas/APIs, carregar base de conhecimento (RAG) e disponibilizar o **Chat web** nativo no navegador.
- **Modelo de linguagem (LLM):** **Ollama** em execução local (utilizando um modelo leve compatível com o hardware da máquina, como `llama3.2:3b` ou `qwen2.5:3b`), sem dependência de créditos pagos nem exposição de chaves de API externas.
- **Base de conhecimento (Dados):** Documentos estruturados com requisitos mínimos/recomendados dos jogos e emuladores mais populares do protótipo, além do guia de especificações no Windows.

---

## Comparação das opções

Comparação entre as duas principais opções avaliadas para o MVP de 2 semanas do Merlin Stead:

| Critério | Opção A — Botpress (Nuvem · Abordagem Híbrida + RAG) | Opção B — Flowise + Ollama (Execução Local · Escolhida) |
| :--- | :--- | :--- |
| **Utilidade** | Fluxos visuais, base de conhecimento (RAG) e widget de **Chat web** prontos na nuvem. | Fluxos visuais completos, RAG local, conexão fácil com APIs/webhooks e **Chat web** integrado rodando localmente. |
| **Custo** | Plano gratuito com cotas limitadas de mensagens e armazenamento. | **Custo zero** e **sem limite de mensagens/tokens**, rodando 100% na máquina local. |
| **Riscos** | Dependência de serviço em nuvem e risco de atingir a cota gratuita nos testes. | Exige atenção ao desempenho da máquina local para manter respostas rápidas; mitigado escolhendo modelos leves no Ollama. |
| **Privacidade** | Mensagens trafegam em nuvem. | **Privacidade máxima:** os dados não saem da máquina local, reforçando a conformidade com a LGPD. |

---

## Justificativa
A escolha pela **Opção B — Flowise + Ollama (Execução Local)** com **abordagem híbrida** atende melhor às necessidades do projeto:
1. **Utilidade:** o Flowise oferece construção visual de fluxos, suporte nativo a **RAG** com a base de requisitos de jogos e interface de **Chat web** pronta para a demonstração em sala (alinhada ao requisito de rodar localmente citado na Aula 01).
2. **Custo e liberdade de testes:** por usar o Ollama localmente, a dupla pode fazer quantos testes conversacionais precisar até 14/12/2026 sem risco de estourar cotas gratuitas ou depender de cartão de crédito/chaves pagas.
3. **Riscos controlados:** o uso de modelos compactos no Ollama reduz o tempo de resposta, e a base de conhecimento (RAG) evita alucinações sobre requisitos de jogos, mantendo a regra de admitir limitações quando o título não estiver na base.
4. **Privacidade (LGPD):** além de rodar localmente sem enviar dados para servidores externos, o assistente segue o RNF05 pedindo apenas dados técnicos do hardware (CPU, RAM, GPU) e o nome do jogo.

---

## Canais previstos
- **Chat web (navegador):** definido como **canal único** do projeto Merlin Stead.
  - **Motivo:** fácil de acessar em computador ou celular sem instalar aplicativos extras, ideal para o usuário testar antes de baixar um jogo e prático para a demonstração em sala.
  - **Canais não adotados:** WhatsApp e Telegram não serão utilizados neste projeto.

---

## Riscos e como reduzir

| Risco identificado | Impacto no Merlin Stead | Medida de mitigação |
| :--- | :--- | :--- |
| **Alucinação do LLM** | Inventar requisitos de um jogo ou prometer que vai rodar sem certeza. | Instruções rígidas de sistema + **RAG** em base confiável + regra explícita para avisar quando não encontrar o jogo. |
| **Desempenho local (Ollama)** | Respostas lentas em máquinas com menos RAM/GPU (meta RNF01: até 10s). | Utilizar modelo leve/quantizado no Ollama e manter prompts e respostas enxutos. |
| **Exposição de chave de API** | Uso indevido caso alguma API externa auxiliar seja conectada ao Flowise. | Nunca salvar chaves no código ou no GitHub; usar variáveis de ambiente (`.env` no `.gitignore`) e credenciais internas do Flowise. |
| **Privacidade / LGPD** | Usuário enviar dados pessoais sem querer no chat. | Solicitar apenas specs técnicas (CPU, RAM, GPU) e usar dados fictícios durante os testes. |
| **Disponibilidade local** | Flowise ou Ollama não estarem iniciados na hora da apresentação. | Ter roteiro simples de inicialização (`ollama serve` e `npx flowise start`) e testar antes da demonstração. |
| **Perguntas fora do escopo** | Pedidos de pirataria, ROMs ou alteração automática do Windows. | Resposta padrão de recusa educada com redirecionamento para alternativas seguras ou **handoff** para humano. |

---

## Arquitetura implementada versus arquitetura planejada

| Camada | Planejamento | Situação atual |
| :--- | :--- | :--- |
| Interface de chat | Chat web | Implementada como HTML/CSS/JavaScript estático |
| Regras de conversa | Fluxos locais | Implementadas parcialmente em `ui/merlin-demo.js` |
| Modelo de linguagem | Ollama via Flowise | Não conectado na prévia atual |
| RAG/base de conhecimento | Documentos estruturados | Não conectado; existem dois registros simulados no JavaScript |
| API de jogos | GET de catálogo/requisitos | Não implementada |
| Handoff | Webhook POST | Não implementado |

A demonstração local é válida para apresentar persona, fluxo visual e os principais tipos de resposta. Para a entrega da IA conversacional completa, é necessário registrar qual destas integrações foi concluída e substituir os dados simulados por uma fonte verificável.

> **Documento histórico:** a arquitetura anterior estudava Flowise + Ollama. A decisão atual registrada na Aula 06 é **Electron + API Gemini**; consulte `06-tecnologia.md`.
