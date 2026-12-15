const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('merlinApi', {
  askGemini: (payload) => ipcRenderer.invoke('gemini:ask', payload),
  enviarHandoff: (dadosTecnicos) => ipcRenderer.invoke('handoff:send', dadosTecnicos)
});
