# Integrações do assistente

> **Projeto:** Merlin Stead · **Dupla:** Alan e Debora · **Plataforma:** Flowise + Ollama (Execução Local) · **Canal único:** Chat web
>
> **Documento histórico:** a arquitetura anterior estudava Flowise + Ollama. A versão atual utiliza **Electron + API Gemini** e está registrada em `07-integracoes.md`.

## Integrações previstas

| # | O que o assistente precisa | Sistema envolvido | Tipo (API ou Webhook) | Método |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Buscar requisitos mínimos/recomendados, gênero e link do trailer do jogo ou emulador | Base de requisitos (documentos RAG / dados simulados → Google Planilhas / API de jogos) | **API / RAG** (assistente consulta) | `GET` |
| **2** | Interpretar perguntas livres e gerar explicações sobre gargalos e alternativas leves | Modelo de linguagem local (**Ollama** conectado ao **Flowise**) | **API local** (assistente consulta) | `POST` |
| **3** | Encaminhar atendimento humano com resumo da conversa e hardware já informado | Sistema de suporte / atendimento (testado inicialmente com `webhook.site`) | **Webhook / API** (envio de evento) | `POST` |

---

## Primeira integração a implementar
- **Escolha:** **Integração 1 — Consulta de requisitos de jogos e emuladores (Base local / API `GET`)**.
- **Estratégia incremental (começar pequeno):**
  1. **Passo 1 (simulação):** começar com respostas simuladas em JSON/tabela ou documento RAG carregado no próprio **Flowise** para validar os 3 fluxos principais no **Chat web**.
  2. **Passo 2 (fonte externa simples):** conectar a uma planilha (Google Planilhas) ou endpoint JSON de teste para consultar os jogos sem alterar o fluxo manualmente.
  3. **Passo 3 (evolução futura):** se houver tempo hábil, conectar a uma API externa de catálogo de jogos.

---

## Dados enviados e recebidos

### 1. Consulta de requisitos do jogo (`GET`)
- **Quando ocorre:** após o usuário informar o jogo desejado no Chat web.
- **Dados enviados (parâmetro de busca):** nome normalizado do jogo (ex.: `jogo=stardew-valley`).
- **Dados recebidos (exemplo em JSON):**
```json
{
  "jogo": "Stardew Valley",
  "genero": "RPG / Simulação",
  "requisitos_minimos": {
    "cpu": "2 GHz",
    "ram_gb": 2,
    "gpu": "256 MB (Shader Model 3.0+)",
    "armazenamento_gb": 0.5
  },
  "requisitos_recomendados": {
    "cpu": "2 GHz+",
    "ram_gb": 4,
    "gpu": "Integrada ou dedicada básica",
    "armazenamento_gb": 0.5
  },
  "trailer_url": "https://www.youtube.com/watch?v=ot7uXNQskhs"
}
```
- **Como o assistente usa:** compara `cpu`, `ram_gb`, `gpu` e `armazenamento_gb` informados pelo usuário com os blocos `requisitos_minimos` e `requisitos_recomendados` e devolve o veredito (*Roda tranquilo*, *Roda no mínimo* ou *Não recomendado*).

### 2. Encaminhamento para atendimento humano — Handoff (`POST`)
- **Quando ocorre:** após 3ª falha no fallback ou pedido explícito do usuário (`falar_com_humano`).
- **Dados enviados (exemplo em JSON):**
```json
{
  "evento": "handoff_humano",
  "canal": "chat_web",
  "ultima_intent": "verificar_compatibilidade",
  "jogo_consultado": "GTA V",
  "hardware_informado": {
    "cpu": "Intel Core i3-10100",
    "ram_gb": 8,
    "gpu": "Integrada"
  },
  "resumo": "Usuário perguntou se GTA V roda no notebook e solicitou atendimento humano."
}
```
- **Resposta esperada:** status `200` ou `201` confirmando o recebimento do chamado.

---

## Plano B quando falhar

Toda chamada externa no **Flowise** possui tratamento de erro para nunca travar o usuário no Chat web nem inventar requisitos:

| Problema / Status HTTP | Significado | Plano B no Merlin Stead |
| :--- | :--- | :--- |
| **Serviço demora (timeout)** | API não respondeu dentro do tempo esperado (meta RNF01: até 10s) | Exibir mensagem de espera curta; se persistir, consultar base local resumida ou oferecer retorno posterior. |
| **Erro `400`** | Pedido mal formado (parâmetro vazio ou inválido) | Validar/limpar o nome do jogo e pedir ao usuário que confirme o título digitado. |
| **Erro `401` ou `403`** | Sem permissão ou chave inválida | Não expor erro técnico ao usuário; avisar indisponibilidade temporária e registrar para a equipe revisar a chave na plataforma. |
| **Erro `404`** | Jogo ou registro não encontrado na base | **Não inventar requisitos:** informar claramente que o jogo não foi encontrado na base atual e pedir o nome completo ou encaminhar para humano. |
| **Erro `429`** | Limite de requisições excedido (cota) | Aguardar antes de tentar novamente e reduzir chamadas repetidas na mesma conversa usando contexto. |
| **Erro `500` (ou serviço fora)** | Falha no servidor externo | Tentar uma segunda vez; se falhar, acionar o fallback seguro e oferecer handoff. |
| **Aviso de webhook falso** | Chamada recebida sem autenticação válida | Validar o cabeçalho secreto/assinatura antes de processar qualquer evento recebido. |

---

## Segurança e privacidade
- **Proteção de chaves de API:** nenhuma chave, token ou segredo é salvo no código ou no repositório do GitHub. Credenciais auxiliares ficam armazenadas exclusivamente nas variáveis/credenciais internas do **Flowise** ou em `.env` ignorado pelo `.gitignore`.
- **Menor privilégio:** integrações de consulta utilizam permissão apenas de leitura (`GET`).
- **LGPD (Lei nº 13.709/2018):**
  - **Minimização de dados:** só trafegam nas integrações o nome do jogo/emulador e especificações técnicas de hardware (CPU, RAM, GPU e armazenamento); além disso, o processamento do LLM com **Ollama** ocorre 100% localmente.
  - **Sem dados sensíveis:** o assistente não solicita nem envia CPF, nome completo, e-mail ou arquivos pessoais.
  - **Testes seguros:** todas as validações em ferramentas como `webhook.site` e **Flowise** usam exclusivamente dados fictícios.

---

## Status da implementação
- [x] Planejamento das integrações necessárias (`API/RAG` de requisitos, `Ollama` local via `Flowise` e `Webhook/API` de handoff).
- [x] Definição dos formatos JSON de entrada/saída e dos caminhos de falha (Plano B).
- [x] Documentação dos cuidados de segurança, chaves e LGPD.
- [ ] Criação do fluxo base no **Flowise** integrado ao **Ollama** (canal **Chat web**) com os 3 fluxos principais.
- [ ] Teste prático da primeira chamada simulada e validação do webhook de handoff (`webhook.site`).

---

## Situação atual consolidada

A documentação técnica das integrações permanece válida como **desenho arquitetural**.

- `GET` para requisitos: não implementado no navegador; os dados são objetos locais em `ui/merlin-demo.js`.
- `POST` para Ollama: não implementado; não há chamada externa no protótipo atual.
- `POST` de handoff: não implementado; a prévia informa que não enviou dados.
- RAG: planejado no Flowise, mas não configurado neste repositório.
- Segurança: a demonstração não solicita dados pessoais e não envia informações a serviços externos.

Para uma próxima entrega funcional, a dupla deve registrar: URL da integração, método, exemplo real de entrada/saída, status HTTP recebido, tratamento de erros e evidências (captura ou log) da chamada.
