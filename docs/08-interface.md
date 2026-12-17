# Interface e jornada do usuário

> Projeto: Merlin Stead · Dupla: Alan e Debora · Canal: aplicativo desktop Electron

## Identidade do assistente

- **Nome:** Merlin Stead.
- **Tipo de aplicativo:** desktop Windows criado com Electron.
- **Avatar:** símbolo de mago/gamer utilizado na interface.
- **Tom:** informal, respeitoso, paciente e objetivo.
- **Cores:** tema escuro com destaque dourado, vermelho e verde para estados.
- **Propósito:** coletar o hardware, apresentar compatibilidade e orientar ajustes ou alternativas.

A interface HTML é carregada na janela Electron. A chamada Gemini ocorre no processo principal; a chave não é exposta ao renderer. O uso real depende de configuração e disponibilidade da API.

## Mapa da jornada

| Etapa | O usuário faz | O que sente | Oportunidade |
| :--- | :--- | :--- | :--- |
| Descobre | Abre o aplicativo desktop | Curiosidade | Identidade clara e convite direto |
| Informar | Preenche hardware ou pede ajuda `dxdiag` | Incerteza | Explicação simples e perfil pronto |
| Perguntar | Digita o jogo ou escolhe feitiço rápido | Atenção | Resposta rápida e exemplos visuais |
| Resolver | Recebe mínimo, recomendado e veredito | Alívio ou preocupação | Destacar gargalo e próximo passo |
| Alternativa | Pergunta sobre leve/emulador | Busca de opção | Mostrar pelo menos duas opções legais |
| Transferir | Aciona “Escalar para Suporte Técnico” | Busca de atendimento | Confirmar envio somente quando o webhook configurado responder com sucesso |
| Avaliar | Responde Sim ou Não após a resposta | Desejo de concluir ou pedir mais ajuda | Agradecer sem persistir nem transmitir a escolha |

## Telas existentes

A prévia utiliza duas variantes em `ui/`:

- `ui/index.html`: interface principal com chat, hardware lateral e perfis rápidos.
- `ui/teste-interface.html`: variante de teste da interface.
- `ui/merlin-demo.js`: respostas demonstrativas compartilhadas.

A base JSON contém 15 registros e pode fornecer contexto a certas chamadas Gemini; não possui fontes nem datas de verificação. Os resultados locais de compatibilidade são demonstrativos e não garantem execução.

Telas conceituais necessárias:

1. **Boas-vindas:** apresentação, limites e opções rápidas.
2. **Fluxo principal:** entrada de hardware, jogo e cartão de compatibilidade.
3. **Erro/handoff:** reformulação, menu e explicação clara sobre atendimento humano.

Não há link de protótipo Figma anexado ao repositório nesta revisão.

## Mensagens principais

### Boas-vindas

> Oi! Eu sou o Merlin Stead, seu assistente de IA para compatibilidade de jogos e emuladores.

### Hardware não informado

> Sem problema. Use `Win + R`, digite `dxdiag` e veja Processador, Memória e Exibir.

### Resultado desconhecido

> Não achei esse jogo na base demonstrativa. Pode confirmar o nome completo ou escolher Stardew Valley ou GTA V? Não vou inventar requisitos.

### Fora do escopo

> Não posso fornecer ROMs, BIOS, cracks ou instalar jogos. Posso verificar compatibilidade ou indicar opções legais.

### Handoff

> O envio depende do endpoint de suporte configurado. Se não estiver disponível, o Merlin informa que o chamado não foi enviado.

### Satisfação

> Essa resposta resolveu sua dúvida? **Sim** · **Não**

A escolha é confirmada localmente, mas não é armazenada nem transmitida; portanto, não há cálculo de CSAT nesta versão.

## Checklist de acessibilidade

| Item | Avaliação |
| :--- | :--- |
| Linguagem simples | Adequada; há explicações de CPU, RAM e GPU |
| Uso do teclado | Campos e botões são elementos HTML nativos; verificar ordem de foco em navegação completa |
| Contraste | Verificar todas as combinações de texto/fundo com ferramenta de contraste antes da apresentação |
| Não usar somente cor | Os cartões usam texto e ícones além da cor de estado |
| Área de toque | Botões visíveis, mas devem ser testados em celular para garantir altura e espaçamento adequados |
| Zoom | Layout deve ser retestado em zoom de 200% e em telas estreitas |
| Leitor de tela | Melhorar rótulos e anúncios dinâmicos das novas mensagens, se necessário |
| Tempo | Não há temporizador no chat atual |
| Alternativas textuais | O conteúdo visual principal já possui texto equivalente |

Critério esperado pela Aula 08: pelo menos **4,5:1** de contraste para texto comum no nível AA.

## Melhorias previstas

1. Adicionar indicador de “consultando” durante chamadas reais.
2. Adicionar respostas rápidas como “Verificar jogo”, “Achar hardware”, “Emuladores” e “Falar com alguém”.
3. Manter sempre disponível uma opção de volta ou cancelamento.
4. Anunciar novas mensagens para leitores de tela.
5. Criar protótipo navegável no Figma ou documentar claramente que o HTML é o protótipo de entrega.
6. Executar teste rápido com pelo menos cinco usuários ou colegas, registrando conclusão da tarefa, travamentos e satisfação.
