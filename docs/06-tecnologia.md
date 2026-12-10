# Tecnologia do assistente

> **Projeto:** Merlin Stead · **Dupla:** Alan e Debora · **Canal único:** Chat web (navegador)

## Abordagem escolhida
- **Abordagem:** **Híbrida** (Regras + NLU/Intents + IA Generativa com base de conhecimento / RAG).
- **Como funciona no Merlin Stead:**
  - **Regras e fluxos:** controlam o caminho principal (coleta de CPU, RAM, GPU e armazenamento), menus de opção, guia `dxdiag`, fallback em níveis e handoff para humano.
  - **IA generativa (LLM) com limites e RAG:** interpreta frases livres do usuário em linguagem natural, consulta a base de requisitos de jogos/emuladores e gera explicações didáticas sobre gargalos, ajustes gráficos e alternativas leves.

---

## Plataforma e modelo
- **Plataforma de construção:** **Botpress** (criação visual de fluxos de conversa em blocos, suporte nativo a base de conhecimento/RAG e publicação rápida em **Chat web**).
- **Modelo de linguagem (LLM):** Modelo de linguagem gerenciado integrado à plataforma (via API segura, sem chaves expostas no repositório), guiado por instruções de persona, escopo e limites.
- **Base de conhecimento (Dados):** Documentos estruturados com requisitos mínimos/recomendados dos jogos e emuladores mais populares do protótipo, além do guia de especificações no Windows.

---

## Comparação das opções

Comparação entre as duas principais opções avaliadas para o MVP de 2 semanas do Merlin Stead:

| Critério | Opção A — Botpress (Nuvem · Abordagem Híbrida + RAG) | Opção B — Flowise + Ollama (Execução Local) |
| :--- | :--- | :--- |
| **Utilidade** | Fluxos visuais, base de conhecimento (RAG) e widget de **Chat web** prontos para testar e demonstrar rapidamente. | Alta flexibilidade para conectar fluxos e LLMs locais, mas exige configuração manual de interface web e infraestrutura local. |
| **Custo** | Plano gratuito com cotas de mensagens/armazenamento suficientes para o protótipo e apresentação. | Sem cobrança por uso de API, porém exige hardware local potente (muita RAM/GPU) para rodar modelos sem lentidão. |
| **Riscos** | Dependência de serviço em nuvem, limites da cota gratuita e risco de alucinação se a base de requisitos estiver incompleta. | Lentidão nas respostas em computadores básicos (inviabilizando o requisito de resposta em até 10s) e maior complexidade de setup no prazo curto. |
| **Privacidade** | Mensagens trafegam em nuvem; mitigado ao **não solicitar dados pessoais** (apenas peças de hardware e nome do jogo). | Dados não saem da máquina local, oferecendo maior isolamento, mas sem necessidade crítica já que o projeto não trata dados sensíveis. |

---

## Justificativa
A escolha pela **abordagem híbrida no Botpress** atende melhor aos quatro critérios do projeto:
1. **Utilidade:** combina previsibilidade (regras para vereditos *Roda tranquilo / No mínimo / Não roda*, fallback em níveis e handoff) com flexibilidade para conversar com jogadores casuais em linguagem simples.
2. **Custo e prazo:** o plano gratuito permite construir, testar e publicar o **Chat web** dentro do prazo de 2 semanas (até 14/12/2026) sem custo financeiro nem exigência de máquina local potente para hospedar LLM.
3. **Riscos controlados:** o uso de base de conhecimento (RAG) reduz alucinações sobre requisitos de jogos, mantendo a regra do projeto de admitir limitações quando o título não estiver na base.
4. **Privacidade (LGPD):** em conformidade com o RNF05, o assistente pede apenas dados técnicos do hardware (CPU, RAM, GPU) e o nome do jogo, sem coletar nome completo, CPF, e-mail ou arquivos pessoais.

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
| **Exposição de chave de API** | Uso indevido da conta ou cobranças inesperadas. | Nunca salvar chaves no código ou no GitHub; usar variáveis de ambiente / segredos da plataforma (`.env` no `.gitignore` caso haja scripts). |
| **Privacidade / LGPD** | Usuário enviar dados pessoais sem querer no chat. | Solicitar apenas specs técnicas (CPU, RAM, GPU) e usar dados fictícios durante os testes. |
| **Cota do plano gratuito** | Atingir limite de mensagens ou armazenamento na nuvem. | Manter prompts enxutos, base de conhecimento objetiva com jogos populares e monitorar o consumo durante os testes. |
| **Perguntas fora do escopo** | Pedidos de pirataria, ROMs ou alteração automática do Windows. | Resposta padrão de recusa educada com redirecionamento para alternativas seguras ou **handoff** para humano. |
