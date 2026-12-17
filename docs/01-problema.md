# Merlin Stead
# Dupla: Alan e Debora

## Cenário
Jogos eletrônicos no dia a dia (PCs, notebooks básicos e dispositivos usados para lazer), onde muitos jogadores têm dificuldade para saber se um jogo ou emulador vai funcionar bem no aparelho que possuem.

## Público-alvo
Pessoas que gostam de jogar no dia a dia, mas não têm tempo (ou conhecimento técnico) para ficar pesquisando especificações de hardware, requisitos de jogos e configurações de emuladores.

## Necessidade
Evitar frustração ao baixar ou comprar jogos pesados demais para o dispositivo, oferecendo uma resposta rápida e clara sobre compatibilidade, desempenho esperado (sem travamentos/delay) e orientações básicas de emuladores.

## Objetivo do assistente
Analisar as configurações do dispositivo do usuário (CPU, memória RAM, placa de vídeo e armazenamento), comparar com os requisitos do jogo ou emulador desejado e informar de forma objetiva se vai rodar (**Sim**, **Com ajustes** ou **Não**), sugerindo configurações recomendadas, alternativas mais leves e uma prévia informativa do jogo (resumo do estilo, jogabilidade e link para trailer oficial).

## Natureza: assistente cognitivo
Entende linguagem natural e contexto para apoiar o usuário na verificação de compatibilidade, recomendação de jogos leves e orientação sobre emuladores, consultando dados do sistema e bases de requisitos.

---

## Escopo realista para 2 semanas (MVP)

### O que o assistente VAI fazer
1. **Diagnóstico do dispositivo:** receber as especificações do usuário (ou ler automaticamente via script simples local no Windows) — CPU, RAM, GPU e espaço em disco.
2. **Verificação de compatibilidade:** comparar o hardware com os requisitos mínimos e recomendados do jogo/emulador e dar um veredito claro (*Roda tranquilo*, *Roda no mínimo* ou *Não recomendado*).
3. **Sugestões práticas:** indicar ajustes gráficos (ex.: resolução 720p, gráficos no baixo) ou recomendar **jogos parecidos mais leves** quando o PC não aguentar.
4. **Guia de emuladores:** indicar qual emulador combina com o aparelho (ex.: consoles retrô mais leves vs. mais pesados) e boas práticas de configuração.
5. **Prévia informativa do jogo:** apresentar um resumo rápido do jogo (gênero, estilo de gameplay, tempo médio) e link para vídeo/trailer oficial, sem precisar executar o jogo.

### O que foi REMOVIDO do escopo (pesado demais para 2 semanas)
- **Prévia jogável dentro do assistente:** rodar ou fazer streaming interativo de jogos dentro do chat exigiria infraestrutura de nuvem/emulação web complexa, inviável no prazo de 2 semanas. Foi substituída pela **prévia informativa**.
- **Download ou instalação automática de jogos, ROMs ou emuladores:** fora do escopo por complexidade técnica, segurança e direitos autorais.
- **Alteração automática de configurações do Windows ou drivers:** o assistente apenas orienta o usuário, mantendo supervisão humana.

## Atualização de estado — prévia atual

A proposta descreve a visão do produto; o estado implementado é mais restrito. O projeto atual é um aplicativo desktop Electron para Windows, com respostas locais demonstrativas para Stardew Valley e GTA V e integração Gemini no processo principal. Uma chamada neutra de conectividade Gemini respondeu HTTP 200; isso não mede a qualidade das respostas do assistente. A base local fornece contexto a algumas chamadas, mas seus 15 registros não têm fonte nem data de verificação. O botão de handoff aciona o handler configurado; a entrega real depende de `HANDOFF_WEBHOOK_URL` com endpoint HTTPS controlado pela equipe.

Os resultados de compatibilidade apresentados na interface são demonstrativos e não garantem execução. Os critérios de sucesso abaixo permanecem metas, não resultados medidos.

## Critérios de sucesso
- O usuário consegue informar (ou enviar) as especificações do seu dispositivo e receber uma resposta de compatibilidade em menos de 1 minuto.
- As respostas distinguem claramente **requisitos mínimos** vs. **recomendados**.
- Quando um jogo não roda, o assistente oferece pelo menos **2 alternativas viáveis** ou ajustes práticos.
- O assistente não inventa requisitos quando não tiver certeza (avisa o usuário e pede confirmação).
