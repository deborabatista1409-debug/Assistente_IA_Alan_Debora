# Merlin Stead — Assistente de compatibilidade para jogos

Projeto integrador de Planejamento de Assistentes em IA (CETAM Maués), desenvolvido por Alan e Debora. O Merlin ajuda a consultar informações sobre jogos, emuladores e hardware; resultados de compatibilidade da interface atual são demonstrativos, não uma garantia de execução.

## Requisitos

- Windows 10 ou superior (o projeto usa Electron).
- Node.js 22.12.0 ou mais recente e npm (no Windows PowerShell, use `npm.cmd` para evitar bloqueio de scripts).
- Chave da API Gemini para respostas generativas. Sem a chave, a interface abre, mas a integração com a IA informa que não está configurada.

## Instalação e execução

No PowerShell, na pasta do projeto:

```powershell
npm.cmd ci
Copy-Item .env.example .env
```

Edite `.env` localmente e preencha `GEMINI_API_KEY` com uma chave criada no Google AI Studio. Não compartilhe nem versione esse arquivo. Em seguida:

```powershell
npm.cmd start
```

Comandos auxiliares:

```powershell
npm.cmd run check-env
npm.cmd run test:local
npm.cmd run test:webhook:local
npm.cmd run test:requirements
npm.cmd run test-webhook
```

Para habilitar o botão “Escalar para Suporte Técnico”, configure `HANDOFF_WEBHOOK_URL` no `.env` com a URL HTTPS do endpoint de suporte que a equipe controla. O `.env.example` deixa esse valor vazio porque o repositório não cria nem conhece o endpoint oficial. Endpoints remotos sem HTTPS são recusados; HTTP é permitido apenas para loopback. `npm.cmd run test:webhook:local` valida o envio contra um servidor local temporário e não transmite dados para a internet. `npm.cmd run test-webhook` envia um POST externo de payload fictício; só execute após configurar uma URL de teste sob seu controle.

## O que está implementado

- Aplicação desktop Electron, com `contextIsolation` habilitado e `nodeIntegration` desabilitado.
- Electron 45.8.x, atualizado para eliminar os avisos de alta severidade encontrados na versão anterior.
- Chamadas à API Gemini realizadas no processo principal; modelo padrão em `GEMINI_MODEL` (atualmente `gemini-3.5-flash-lite`).
- Respostas locais demonstrativas para dois jogos (Stardew Valley e GTA V), algumas intenções comuns e fallback.
- Uma base JSON de 15 jogos/emuladores usada para incluir contexto em certas chamadas Gemini. Os registros ainda não incluem fonte nem data de verificação, então não devem ser tratados como requisitos oficiais.
- Botão de handoff conectado ao webhook configurado em `HANDOFF_WEBHOOK_URL`; sem URL, a interface informa que o envio não foi feito.
- Pergunta de satisfação “Essa resposta resolveu sua dúvida?” com opções Sim/Não após respostas locais, Gemini e handoff; o feedback fica apenas na sessão, sem coleta ou envio externo.
- A avaliação é anônima e não é persistida; portanto, o projeto ainda não calcula uma nota CSAT.
- Campos para anexar imagens e consultar a IA; confirme a configuração e disponibilidade da API antes de demonstrar esse fluxo.

## Testes e limites das métricas

`npm.cmd run test:local` executa os 15 cenários conversacionais locais documentados em [docs/09-testes.md](docs/09-testes.md), a regressão para remover a miniatura e a interação local de satisfação. TC12 e TC14 usam verificações controladas para simular indisponibilidade da API e impedir o envio de dado pessoal. `npm.cmd run test:webhook:local` testa o payload real do handler usando somente loopback, sem endpoint externo. Esses testes não substituem a avaliação de qualidade das respostas reais do Gemini nem a validação do endpoint de suporte da equipe.

`npm.cmd run test:requirements` valida a estrutura da base e calcula acurácia, precisão, recall, F1 e matriz de confusão num conjunto fixo de consultas com nomes e aliases. Essa medição cobre **somente a correspondência de títulos à base**, não a precisão dos requisitos, respostas Gemini, compatibilidade real ou satisfação dos usuários.

Os testes locais verificam os 15 cenários, o anexo, o feedback e o payload do webhook em loopback. Para que o botão de suporte entregue um chamado real, falta apenas configurar e validar a URL HTTPS oficial da equipe. A chamada neutra Gemini confirmou conectividade HTTP 200, sem avaliar a qualidade geral das respostas. O benchmark da base: 15/15 registros válidos e 20/20 correspondências. Esses resultados não representam uma taxa global de acerto do assistente.

## Documentação

- [Problema e proposta](docs/01-problema.md)
- [Requisitos e escopo](docs/02-requisitos.md)
- [Persona](docs/03-persona.md)
- [Fluxos e intents](docs/04-fluxos.md)
- [Tecnologia (Aula 06)](docs/06-tecnologia.md)
- [Integrações (Aula 07)](docs/07-integracoes.md)
- [Interface e jornada (Aula 08)](docs/08-interface.md)
- [Testes, métricas e matriz de confusão (Aula 09)](docs/09-testes.md)
- [Estado atual do projeto](docs/RELATORIO-ATUAL.md)

Os documentos `docs/05-tecnologia.md` e `docs/06-integracoes.md` são versões anteriores/históricas.
