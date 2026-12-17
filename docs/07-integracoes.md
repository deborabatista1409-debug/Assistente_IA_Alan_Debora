# Integrações do assistente

## Integrações previstas

| Sistema | Objetivo | Método / caminho | Situação |
| :--- | :--- | :--- | :--- |
| API Google Gemini | Responder perguntas abertas e analisar imagens enviadas | HTTPS POST do processo principal Electron | Código implementado; uso depende de chave, internet e cota |
| Base local `data/requisitos-jogos.json` | Incluir dados de um título reconhecido no contexto Gemini | Leitura local de JSON, sem GET externo | Implementada; 15 registros sem fonte/data de verificação |
| Webhook de suporte | Enviar dados técnicos para uma URL configurada | HTTPS POST pelo processo principal | Botão conectado; URL real depende de configuração da equipe; teste de loopback disponível |

## Primeira integração a implementar

A chamada Gemini está implementada no processo principal do Electron. Para elevar a confiabilidade da compatibilidade, a prioridade seguinte é conferir as fontes da base local e implementar comparação real de hardware; hoje há respostas locais demonstrativas apenas para dois jogos. O botão de handoff aciona o handler IPC e informa sucesso ou falha. A URL do endpoint de suporte deve ser fornecida pela equipe e configurada no `.env`; o teste `npm.cmd run test:webhook:local` verifica o POST do próprio handler contra um servidor temporário em loopback.

## Dados enviados e recebidos

### Gemini

Quando a integração Gemini é usada, o renderer envia ao processo principal a mensagem, histórico recente, campos de hardware e, se anexada, imagem. O processo principal monta o pedido com instruções do Merlin, contexto da conversa e eventual registro JSON reconhecido. Portanto, esses dados podem ser transmitidos ao serviço do Google. Não inclua dados pessoais.

Exemplo simplificado do conteúdo do aplicativo:

```json
{
  "message": "Esse jogo roda no meu PC?",
  "hardware": {
    "cpu": "modelo informado pelo usuário",
    "ram": 8,
    "gpu": "modelo informado pelo usuário",
    "os": "Windows"
  },
  "history": [],
  "image": null
}
```

O retorno do processo IPC contém `ok` e `text`. Falhas conhecidas retornam mensagens explicativas em vez de afirmar sucesso.

### Webhook de suporte

O handler `handoff:send` envia, quando chamado, `evento`, `canal`, `timestamp` e os campos de hardware/jogo/diagnóstico para `HANDOFF_WEBHOOK_URL`. O código não encaminha histórico de conversa. O botão “Escalar para Suporte Técnico” aciona esse handler. `scripts/test-webhook-local.js` valida o mesmo módulo contra um receptor local temporário; `scripts/test-webhook.js` envia um payload fictício a um serviço externo somente se executado com URL configurada.

## Plano B quando falhar

| Falha | Comportamento implementado |
| :--- | :--- |
| Chave Gemini ausente | A interface recebe aviso de integração não configurada. |
| Timeout/rede | Retorna mensagem para verificar conexão e tentar novamente. |
| HTTP 429 | Informa limite temporário; consultas de compatibilidade tentam novamente com espera de 2 e 4 segundos. Busca de mercado tenta fallback sem Google Search, exceto quando a cota está esgotada. |
| HTTP 503 | Informa indisponibilidade temporária. Consultas com busca repetem a chamada com espera limitada; demais chamadas não têm retry geral para 503. |
| HTTP 403 ou erro não tratado | Resposta genérica sem expor detalhes técnicos; busca de mercado pode tentar sem Search. |
| Título não reconhecido na base JSON | O prompt informa que não há registro local e pede para não inventar fonte; a resposta generativa ainda precisa ser conferida. |
| Webhook sem URL, erro HTTP ou timeout | O handler devolve falha e mensagem; a interface informa que o chamado não foi enviado. Sem confirmação do serviço externo, não há garantia de atendimento humano. |

## Segurança e privacidade

- Manter `GEMINI_API_KEY` e `HANDOFF_WEBHOOK_URL` apenas no `.env` local, ignorado pelo Git; não publicar nem enviar a chave por chat.
- A chave é lida pelo processo principal, não pelo renderer.
- `contextIsolation` está habilitado e `nodeIntegration` desabilitado. O preload expõe apenas funções IPC específicas.
- Mensagem, histórico, dados técnicos e imagem anexada são enviados ao Gemini quando essa integração é usada. Informar isso ao usuário e não enviar dados pessoais.
- O webhook inclui somente os dados técnicos definidos no payload e só deve ser testado com endpoint sob controle da dupla e dados fictícios.
- A avaliação Sim/Não após cada resposta é mantida apenas na interface da sessão e não é enviada ao Gemini nem ao webhook.
- Webhooks remotos devem usar HTTPS; HTTP é aceito somente para `localhost`, `127.0.0.1` ou `::1` nos testes locais.
- O projeto não registra fonte, data ou licença dos requisitos atuais; validar a base antes de apresentá-la como factual.

## Status da implementação

- [x] Integração Gemini no processo principal via IPC.
- [x] Contexto opcional da base JSON local no prompt Gemini.
- [x] Tratamentos de erro e retry limitados para alguns status.
- [x] Handler POST de webhook e script de teste.
- [ ] Configurar chave Gemini válida no `.env` e validar conversa completa nesta instalação.
- [ ] Validar fontes e datas de verificação dos 15 registros JSON.
- [x] Conectar o botão de handoff da interface ao handler.
- [x] Validar POST com payload fictício em receptor local de loopback.
- [ ] Configurar o endpoint oficial de suporte no `.env` e validar o POST externo sob controle da equipe.
