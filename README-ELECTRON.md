# Merlin Stead no Electron

## Executar

1. Copie `.env.example` para `.env`.
2. Gere uma chave nova no Google AI Studio e coloque somente em `.env`.
3. Execute `npm install`.
4. Execute `npm start`.

## Segurança

- `.env` é ignorado pelo Git.
- A chave não fica no código da interface.
- A chamada Gemini ocorre no processo principal do Electron.
- O renderer possui `contextIsolation` e `nodeIntegration` desativado.

## Observação

A chave anteriormente compartilhada em texto não deve ser usada. Ela precisa ser revogada e substituída por uma chave nova.
