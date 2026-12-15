# Integrações do assistente

> Projeto: Merlin Stead · Plataforma planejada: Electron + API Gemini · Canal: aplicativo desktop

## Integrações previstas

| # | Necessidade | Sistema | Tipo | Método |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Consultar requisitos mínimos/recomendados | Base RAG, JSON, planilha ou API de jogos | API/RAG | GET |
| 2 | Interpretar perguntas livres e gerar respostas didáticas | API Gemini chamada pelo backend seguro do Electron | API externa | POST |
| 3 | Encaminhar chamado humano | Sistema de atendimento | Webhook/API | POST |

## Primeira integração a implementar

A primeira integração recomendada é uma base local simulada de requisitos.

1. Manter dois ou três jogos verificáveis em JSON ou arquivo RAG.
2. Montar o backend seguro no processo principal do Electron.
3. Chamar a API Gemini somente após validar a intenção e preparar o contexto permitido.
4. Substituir a base simulada por planilha ou API real, se houver tempo.

### Status real

- Dados locais da demonstração estão implementados em `ui/merlin-demo.js`.
- Não existe empacotamento Electron neste protótipo atual.
- Não existe requisição HTTP real para a API Gemini.
- Não existe requisição real de `GET` para uma API ou RAG neste protótipo.
- O webhook de handoff não está conectado; nenhum dado é enviado.

## Dados enviados à API Gemini

A chave não vai no código do renderer. O frontend envia ao processo principal:

```json
{
  "jogo": "Stardew Valley",
  "hardware": {
    "cpu": "Intel Core i3-10100",
    "ram_gb": 8,
    "gpu": "Integrada",
    "armazenamento_gb": 120
  },
  "contexto_requisitos": {
    "minimos": "2 GHz, 2 GB RAM, 256 MB GPU",
    "recomendados": "2 GHz+, 4 GB RAM, GPU integrada ou dedicada básica"
  },
  "veredito_regras": "Roda tranquilo",
  "pergunta": "Explique o resultado de forma simples"
}
```

O backend deve criar um prompt com persona, limites, dados confirmados e instrução para não inventar requisitos. A Gemini deve retornar texto; o veredito principal continua calculado pelas regras locais.

## Segurança e privacidade

- Nunca colocar a chave da API Gemini no HTML, no JavaScript do renderer ou no GitHub.
- Guardar a chave em variável de ambiente ou arquivo `.env` fora do repositório.
- Executar chamadas Gemini pelo processo principal do Electron ou por servidor intermediário.
- Configurar `contextIsolation: true` e não habilitar `nodeIntegration` no renderer.
- Informar ao usuário que o texto pode ser processado por serviço externo.
- Não enviar nome completo, CPF, e-mail, localização, arquivos pessoais ou dados desnecessários.
- Usar dados fictícios nos testes.
- Respeitar limites, política de uso e privacidade do provedor Gemini.

## Plano B quando falhar

| Problema | Plano B |
| :--- | :--- |
| Timeout | Aguardar até o limite definido e informar que está consultando |
| 400/401/403 | Validar payload ou chave sem revelar o segredo ao usuário |
| 404 | Não inventar requisitos; pedir título completo ou encerrar com resultado local |
| 429 | Reduzir chamadas, usar cache e informar limite temporário |
| 500 | Tentar uma vez e usar o fallback seguro |
| Internet indisponível | Usar dados locais demonstrativos já confirmados ou informar indisponibilidade |
| Webhook falso | Validar assinatura/segredo antes de processar |

## Status da implementação

- [x] Planejamento das integrações.
- [x] Formatos JSON documentados.
- [x] Planos de falha definidos.
- [ ] Empacotamento Electron.
- [ ] Integração segura com API Gemini.
- [ ] Primeira chamada real de API ou RAG.
- [ ] Teste de webhook de handoff.
- [x] Estrutura segura da chamada Gemini no processo principal do Electron.
- [x] `.env.example` e proteção do `.env` no `.gitignore`.
- [ ] Configuração da chave Gemini nova.

## Pesquisa web e mercado

A Gemini pode usar Google Search grounding para consultar preços e requisitos atuais. Respostas de mercado devem separar novos, usados e digitais, indicar lojas/plataformas e alertar sobre variação. O projeto não usa scraping de varejistas nem garante estoque.
