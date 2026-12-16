# Integrações do assistente

## Integrações previstas

| Sistema | Objetivo | Método / caminho | Situação |
| :--- | :--- | :--- | :--- |
| API Google Gemini | Responder perguntas abertas e analisar imagens enviadas | HTTPS POST do processo principal Electron | Código implementado; uso depende de chave, internet e cota |
| Base local `data/requisitos-jogos.json` | Incluir dados de um título reconhecido no contexto Gemini | Leitura local de JSON, sem GET externo | Implementada; 15 registros sem fonte/data de verificação |
| Webhook de suporte | Enviar dados técnicos para uma URL configurada | HTTPS POST pelo processo principal | Handler e script de teste implementados; botão de handoff da interface ainda não o aciona |

## Primeira integração a implementar

A chamada Gemini já está implementada no processo principal do Electron, então a próxima etapa para torná-la utilizável é configurar uma chave válida no `.env` e testar a conversa completa pela interface. Para elevar a confiabilidade da compatibilidade, a prioridade seguinte é conferir as fontes da base local e implementar comparação real de hardware; hoje há respostas locais demonstrativas apenas para dois jogos.

## Dados enviados e recebidos

### Gemini

O renderer envia ao processo principal a mensagem, histórico recente, campos de hardware e, se anexada, imagem. O processo principal monta o pedido Gemini com instruções do Merlin, sistema operacional informado, contexto da conversa e eventual registro JSON reconhecido. Logo, o texto e a imagem podem ser transmitidos ao serviço do Google. Não inclua dados pessoais.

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

O handler `handoff:send` envia, quando chamado, `evento`, `canal`, `timestamp` e os campos de hardware/jogo/diagnóstico para `HANDOFF_WEBHOOK_URL`. O código não encaminha histórico de conversa. A interface atualmente mostra uma mensagem local de que o encaminhamento não está conectado; o handler não é acionado pelo botão atual. `scripts/test-webhook.js` envia um payload fictício e externo somente se executado com URL configurada.

## Plano B quando falhar

| Falha | Comportamento implementado |
| :--- | :--- |
| Chave Gemini ausente | A interface recebe aviso de integração não configurada. |
| Timeout/rede | Retorna mensagem para verificar conexão e tentar novamente. |
| HTTP 429 | Informa limite temporário; consultas de compatibilidade tentam novamente com espera de 2 e 4 segundos. Busca de mercado tenta fallback sem Google Search, exceto quando a cota está esgotada. |
| HTTP 503 | Informa indisponibilidade temporária. Consultas com busca repetem a chamada com espera limitada; demais chamadas não têm retry geral para 503. |
| HTTP 403 ou erro não tratado | Resposta genérica sem expor detalhes técnicos; busca de mercado pode tentar sem Search. |
| Título não reconhecido na base JSON | O prompt informa que não há registro local e pede para não inventar fonte; a resposta generativa ainda precisa ser conferida. |
| Webhook sem URL, erro HTTP ou timeout | O handler devolve falha e mensagem; não há garantia de atendimento humano. A interface atual não chama esse handler. |

## Segurança e privacidade

- Manter `GEMINI_API_KEY` e `HANDOFF_WEBHOOK_URL` apenas no `.env` local, ignorado pelo Git; não publicar nem enviar a chave por chat.
- A chave é lida pelo processo principal, não pelo renderer.
- `contextIsolation` está habilitado e `nodeIntegration` desabilitado. O preload expõe apenas funções IPC específicas.
- Mensagem, histórico, dados técnicos e imagem anexada são enviados ao Gemini quando essa integração é usada. Informar isso ao usuário e não enviar dados pessoais.
- O webhook inclui somente os dados técnicos definidos no payload e só deve ser testado com endpoint sob controle da dupla e dados fictícios.
- O projeto não registra fonte, data ou licença dos requisitos atuais; validar a base antes de apresentá-la como factual.

## Status da implementação

- [x] Integração Gemini no processo principal via IPC.
- [x] Contexto opcional da base JSON local no prompt Gemini.
- [x] Tratamentos de erro e retry limitados para alguns status.
- [x] Handler POST de webhook e script de teste.
- [ ] Configurar chave Gemini válida no `.env` e validar conversa completa nesta instalação.
- [ ] Validar fontes e datas de verificação dos 15 registros JSON.
- [ ] Conectar o botão de handoff da interface ao handler.
- [ ] Configurar endpoint de teste sob controle da dupla e executar o POST de handoff.
