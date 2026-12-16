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
npm.cmd run test:requirements
npm.cmd run test-webhook
```

`test-webhook` faz uma requisição POST externa: configure `HANDOFF_WEBHOOK_URL` antes de executá-lo. Não execute esse teste sem uma URL de teste que você controla.

## O que está implementado

- Aplicação desktop Electron, com `contextIsolation` habilitado e `nodeIntegration` desabilitado.
- Electron 45.8.x, atualizado para eliminar os avisos de alta severidade encontrados na versão anterior.
- Chamadas à API Gemini realizadas no processo principal; modelo padrão em `GEMINI_MODEL` (atualmente `gemini-3.5-flash-lite`).
- Respostas locais demonstrativas para dois jogos (Stardew Valley e GTA V), algumas intenções comuns e fallback.
- Uma base JSON de 15 jogos/emuladores usada para incluir contexto em certas chamadas Gemini. Os registros ainda não incluem fonte nem data de verificação, então não devem ser tratados como requisitos oficiais.
- Código de envio para webhook disponível no processo principal; a ação de handoff na interface atual ainda é demonstrativa e não envia chamado.
- Campos para anexar imagens e consultar a IA; confirme a configuração e disponibilidade da API antes de demonstrar esse fluxo.

## Testes e limites das métricas

`npm.cmd run test:local` executa oito cenários automatizados das respostas locais (Stardew Valley, GTA V com GPU integrada, variação de caixa, ajuda com `dxdiag`, emulador de PS2, jogos leves, pergunta fora do escopo e pedido de ROM) e uma regressão para remover a miniatura de imagem. Esses testes verificam regras e conteúdo local da interface; não testam chamadas reais ao Gemini nem a integração com webhook.

`npm run test:requirements` valida a estrutura da base e calcula acurácia, precisão, recall, F1 e matriz de confusão num conjunto fixo de consultas com nomes e aliases. Essa medição cobre **somente a correspondência de títulos à base**, não a precisão dos requisitos, respostas Gemini, compatibilidade real ou satisfação dos usuários.

Na última execução, os oito cenários locais e o teste de regressão do anexo passaram. O benchmark da base também passou: 15/15 registros válidos e 20/20 correspondências. Os demais cenários conversacionais de [docs/09-testes.md](docs/09-testes.md), especialmente os que dependem do Gemini ou de serviços externos, continuam pendentes de validação. Esses resultados não representam uma taxa global de acerto do assistente. O relatório do benchmark registra a amostra, as fórmulas e a matriz para permitir reproduzir o resultado.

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
