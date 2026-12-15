# Tecnologia do assistente

> Projeto: Merlin Stead · Dupla: Alan e Debora · Canal: Chat web

## Abordagem escolhida

**Abordagem híbrida:** regras para coleta de dados, veredito, menus e fallback; IA generativa com limites e RAG para linguagem natural e explicações, conforme recomendado pela Aula 06.

### Como funciona

- Regras controlam a coleta de CPU, RAM, GPU e armazenamento.
- O fluxo de compatibilidade usa requisitos mínimos e recomendados.
- O LLM interpreta dúvidas abertas e gera explicações didáticas.
- O RAG deve limitar respostas aos documentos confiáveis da base de jogos e emuladores.
- Falhas fora da base são encaminhadas ao fallback, não resolvidas por suposição.

## Plataforma e modelo

| Camada | Decisão definida | Estado atual |
| :--- | :--- | :--- |
| Plataforma desktop | Electron | Planejada; interface web atual ainda não está empacotada como aplicativo |
| Modelo de linguagem | API Gemini | Planejada; não conectada ao protótipo atual |
| Backend seguro | Processo principal do Electron ou servidor local simples | Deve guardar a chave e chamar a API Gemini |
| Base de dados | RAG ou JSON/planilha de requisitos | Protótipo usa dados locais simulados para dois jogos |
| Canal | Aplicativo desktop baseado em HTML/CSS/JavaScript | Interface web existente pode ser reutilizada pelo Electron |

A opção adotada passa a ser **Electron + API Gemini**, pois permite reutilizar a interface web já criada, distribuir o projeto como aplicativo de desktop e usar um modelo generativo por API sem configurar Ollama em cada máquina.

## Comparação das opções

| Critério | Opção A — Electron + Gemini | Opção B — Flowise + Ollama |
| :--- | :--- | :--- |
| Utilidade | Interface desktop, integração direta com Gemini e acesso fácil aos recursos locais | Fluxos visuais e RAG local, mas exige Node.js, Ollama e modelo instalado |
| Custo | Depende das cotas e preços da API Gemini | Sem cobrança por uso de modelo local; exige hardware compatível |
| Riscos | Internet necessária, limites de uso e dados enviados à nuvem | Resposta pode ficar lenta em computadores simples |
| Privacidade | Dados técnicos podem ser enviados ao provedor; exigir minimização e confirmar política | Dados podem permanecer locais |
| Implantação | `npm`, Electron, chave em backend seguro e empacotamento | Flowise e Ollama precisam ficar ativos localmente |

## Justificativa

Electron é adequado como canal desktop: ele abre uma aplicação própria no Windows e pode usar as telas HTML/CSS/JavaScript já desenvolvidas. A API Gemini pode interpretar mensagens abertas e gerar respostas, mas não deve decidir sozinha a compatibilidade técnica.

A decisão técnica segura é usar uma arquitetura híbrida:

1. Regras locais validam hardware, requisitos e vereditos.
2. A API Gemini recebe apenas os dados necessários e usa a persona aprovada.
3. Dados verificados de jogos devem vir de RAG, JSON ou planilha, nunca da memória da IA sem confirmação.
4. A chave Gemini fica no processo principal do Electron, em variável de ambiente ou em servidor intermediário — nunca no HTML ou JavaScript carregado pelo renderer.

A interface atual não deve ser apresentada como integrada ao Gemini. Ela é uma prévia funcional de UI e regras de demonstração.

## Canais previstos

- **Canal principal:** aplicativo desktop Windows criado com Electron e interface web.
- **Interface adicional:** o mesmo HTML pode ser aberto no navegador durante o desenvolvimento.
- **Canais fora do escopo:** WhatsApp e Telegram não serão usados nesta versão.

## Riscos e como reduzir

| Risco | Redução |
| :--- | :--- |
| Alucinação da Gemini | RAG, dados verificáveis, instruções rígidas e veredito calculado por regras |
| Resposta lenta ou serviço fora | Indicador de consulta, timeout, retry limitado e resposta local por plano B |
| Vazamento da chave Gemini | Chave somente no processo principal/servidor intermediário; `.env` no `.gitignore`; nunca no renderer |
| Dados pessoais enviados à nuvem | Minimização: enviar jogo, dúvida e hardware técnico necessário; não coletar CPF, nome ou arquivos |
| Dependência da internet | Informar indisponibilidade e manter exemplos locais/fallback |
| Custo e cotas da API | Modelo econômico, prompt curto, cache de consultas e limite de chamadas |
| Informações desatualizadas | Mostrar fonte, data e versão dos requisitos |
| Segurança no Electron | Desativar `nodeIntegration` no renderer, configurar `contextIsolation` e controlar navegações externas |
