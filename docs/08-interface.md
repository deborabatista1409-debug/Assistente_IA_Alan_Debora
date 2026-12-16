# Interface e jornada do usuário

> Projeto: Merlin Stead · Dupla: Alan e Debora · Canal: aplicativo desktop Electron

## Identidade do assistente

- **Nome:** Merlin Stead.
- **Tipo de aplicativo:** desktop Windows criado com Electron.
- **Avatar:** símbolo de mago/gamer utilizado na interface.
- **Tom:** informal, respeitoso, paciente e objetivo.
- **Cores:** tema escuro com destaque dourado, vermelho e verde para estados.
- **Propósito:** coletar o hardware, apresentar compatibilidade e orientar ajustes ou alternativas.

As telas HTML atuais podem ser carregadas dentro da janela Electron. Para chamadas Gemini e chaves, o código de interface não deve acessar diretamente APIs que exponham credenciais.

## Mapa da jornada

| Etapa | O usuário faz | O que sente | Oportunidade |
| :--- | :--- | :--- | :--- |
| Descobre | Abre o aplicativo desktop | Curiosidade | Identidade clara e convite direto |
| Informar | Preenche hardware ou pede ajuda `dxdiag` | Incerteza | Explicação simples e perfil pronto |
| Perguntar | Digita o jogo ou escolhe feitiço rápido | Atenção | Resposta rápida e exemplos visuais |
| Resolver | Recebe mínimo, recomendado e veredito | Alívio ou preocupação | Destacar gargalo e próximo passo |
| Alternativa | Pergunta sobre leve/emulador | Busca de opção | Mostrar pelo menos duas opções legais |
| Transferir | Solicita pessoa ou repete uma falha | Impaciência | Informar que o handoff da interface ainda não está conectado e não envia dados |

## Telas existentes

A prévia utiliza duas variantes em `ui/`:

- `ui/index.html`: interface principal com chat, hardware lateral e perfis rápidos.
- `ui/teste-interface.html`: variante de teste da interface.
- `ui/merlin-demo.js`: respostas demonstrativas compartilhadas.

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

> O encaminhamento para uma pessoa está previsto, mas não está conectado nesta prévia. Nenhum dado foi enviado.

## Checklist de acessibilidade

| Item | Avaliação |
| :--- | :--- |
| Linguagem simples | Adequada; há explicações de CPU, RAM e GPU |
| Uso do teclado | Campos e botões são elementos HTML nativos; verificar ordem de foco em navegação completa |
| Contrast | Verificar todas as combinações de texto/fundo com ferramenta de contraste antes da apresentação |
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
