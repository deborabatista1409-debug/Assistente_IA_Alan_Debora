# Fluxos do assistente

> **Projeto:** Merlin Stead · **Dupla:** Alan e Debora · **Canal:** aplicativo desktop Electron para Windows

## Visão geral e arquitetura do fluxo
- **Tipo de fluxo:** **Híbrido** — combina regras e decisões estruturadas (coleta de especificações, verificação de requisitos, menu de opções e fallback em níveis) com IA generativa (entendimento de linguagem natural e explicações didáticas dentro dos limites do escopo).
- **Camadas do assistente:**
  - **Cérebro:** LLM com regras do guia de estilo + base de requisitos de jogos e emuladores.
  - **Fluxo:** diálogos, decisões, tratamentos de falha e handoff com contexto.
  - **Canal:** aplicativo desktop Electron para Windows, com interface local HTML/CSS/JavaScript.

---

## Intents principais

| Intent | Exemplos de frase do usuário | Entidades envolvidas |
| :--- | :--- | :--- |
| `saudacao` | "Oi, tudo bem?", "Olá, preciso de ajuda" | — |
| `verificar_compatibilidade` | "GTA V roda no meu notebook?", "Meu PC aguenta Valorant?" | `jogo`, `dispositivo` |
| `informar_hardware` | "Tenho um i3, 8GB de RAM e sem placa de vídeo" | `cpu`, `ram`, `gpu`, `armazenamento` |
| `ajuda_specs` | "Não sei ver as configurações do meu PC" | `sistema_operacional` |
| `pedir_alternativa_leve` | "Me indica um jogo parecido mais leve que rode aqui" | `jogo`, `genero`, `hardware` |
| `consultar_emulador` | "Qual emulador de PS2 roda bem no meu PC?" | `console`, `hardware` |
| `pedir_previa` | "Como é esse jogo? Tem trailer?" | `jogo` |
| `falar_com_humano` | "Quero falar com um atendente" | `motivo` |
| `despedida` | "Valeu, era só isso!" | — |
| `fallback` | *(mensagem sem intenção reconhecida)* | — |

---

## Fluxo principal

O "caminho feliz" representa o cenário ideal em que o usuário informa o jogo/emulador e o hardware e recebe o veredito completo em até **4 trocas de mensagem**:

1. **Início e boas-vindas:** O Merlin Stead se apresenta na interface desktop como assistente de IA e pergunta qual jogo ou emulador o usuário quer testar e quais são as especificações do computador.
2. **Recebimento do pedido (`verificar_compatibilidade`):** O usuário informa o jogo desejado (e, opcionalmente, já envia seu hardware).
3. **Decisão — Hardware já informado?**
   - Se ainda não informou, o assistente pede **processador (CPU)**, **memória RAM**, **placa de vídeo (GPU)** e **armazenamento**.
4. **Análise de compatibilidade:** O assistente compara o hardware com os **requisitos mínimos** e **recomendados** do jogo.
5. **Decisão — Veredito e resposta:**
   - **Roda tranquilo:** confirma que atende ao recomendado e exibe a **prévia informativa** (resumo do estilo + link de trailer oficial).
   - **Roda no mínimo:** informa que atende aos requisitos mínimos, aponta limitações e sugere ajustes gráficos (ex.: resolução 720p, qualidade no baixo).
6. **Próximo passo e encerramento:** Pergunta se o usuário deseja testar outro jogo, ver alternativas ou encerrar o atendimento com a despedida padrão.

### Exemplo conceitual de conversa no caminho feliz
> **Merlin Stead:** Oi! Eu sou o Merlin Stead, seu assistente de IA para compatibilidade de jogos e emuladores. Me diga qual jogo você quer testar e as configurações do seu PC (ou me peça ajuda para encontrar esses dados)!  
> **Usuário:** Quero saber se Stardew Valley roda no meu notebook. Tenho um i3 de 10ª geração, 8GB de RAM e vídeo integrado.  
> **Merlin Stead:** Boa notícia: **roda tranquilo!** O seu notebook supera os requisitos mínimos e atende bem ao recomendado para Stardew Valley. Ele é um RPG de fazenda e simulação bem leve. Quer que eu te mande o resumo e o link do trailer oficial ou quer testar outro jogo?  
> **Usuário:** Era só isso, valeu!  
> **Merlin Stead:** Foi ótimo ajudar! Se quiser testar outro jogo ou ajustar alguma configuração depois, é só chamar. Bom jogo e até a próxima!

---

## Fluxos alternativos

### Fluxo alternativo 1 — Usuário não sabe as especificações do PC (`ajuda_specs`)
1. Durante o pedido de hardware, o usuário responde que não sabe olhar CPU, RAM ou GPU.
2. O assistente identifica a intent `ajuda_specs` e envia um passo a passo simples para Windows:
   - Pressionar `Win + R`, digitar `dxdiag` e apertar `Enter` (ou abrir o **Gerenciador de Tarefas** com `Ctrl + Shift + Esc` → aba **Desempenho**).
   - Informar apenas **Processador**, **Memória (RAM)** e **Exibir / GPU**.
3. O usuário envia os dados lidos na tela.
4. O fluxo retorna à etapa de **Análise de compatibilidade** do fluxo principal mantendo o jogo já informado no contexto.

### Fluxo alternativo 2 — Jogo não roda, busca de alternativas leves ou emuladores (`pedir_alternativa_leve` / `consultar_emulador`)
1. Na análise de compatibilidade, o assistente identifica que o hardware está abaixo do requisito mínimo (**Não recomendado**).
2. Em vez de encerrar apenas com "não roda", o Merlin explica de forma simples qual componente é o gargalo (ex.: falta de GPU dedicada ou pouca RAM).
3. O assistente oferece dois caminhos na interface desktop:
   - Sugerir **pelo menos 2 jogos parecidos mais leves** dentro do mesmo gênero; ou
   - Indicar **emuladores compatíveis** com o aparelho (ex.: consoles retrô mais leves) e orientações básicas de configuração.
4. O usuário escolhe uma das opções (ou muda de ideia e digita outro jogo), retomando a análise sem precisar reiniciar a conversa.

---

## Tratamento de falhas

### Cenários de falha planejados

| Tipo de falha | Exemplo no chat | Tratamento |
| :--- | :--- | :--- |
| **1. Não entendeu** | Texto solto ou confuso sem intent reconhecida (`"asdf"`, `"veja aí pra mim"`) | Pedir reformulação de forma acolhedora usando variações de resposta. |
| **2. Ambiguidade** | `"Quero ver se roda"` (não informou o jogo nem o hardware) ou `"Roda no meu PC?"` | Perguntar com opções claras para desambiguar: qual jogo/emulador deseja testar e quais as peças do dispositivo. |
| **3. Dado inválido / incompleto** | `"Meu PC tem 8GB de processador e placa Windows"` | Explicar com paciência a diferença entre CPU, RAM e GPU e pedir novamente com um exemplo simples (ou oferecer o guia `dxdiag`). |
| **4. Base / jogo não encontrado** | Jogo muito recente, raro ou sem requisitos confiáveis disponíveis | Não inventar dados: avisar claramente a limitação e pedir o nome exato do jogo ou encaminhar para conferência manual. |
| **5. Fora do escopo** | `"Me manda o link pra baixar a ROM / jogo crackeado"` | Recusar educadamente seguindo a regra legal (sem pirataria/instalação) e redirecionar para o que o Merlin faz. |

### Variações de resposta (para evitar repetição)
Quando não entender a mensagem do usuário, o Merlin Stead alterna entre variações mantendo o mesmo tom respeitoso e direto:
- *"Desculpa, não consegui entender essa parte. Pode me dizer de outro jeito qual jogo você quer verificar ou quais são as peças do seu computador (processador, memória RAM e placa de vídeo)?"*
- *"Hum, não peguei bem o que você precisa. Quer me mandar o nome do jogo e as configurações do PC, ou prefere ajuda para achar esses dados?"*
- *"Não ficou claro para mim. Você quer: (1) testar um jogo, (2) ver alternativas mais leves ou (3) tirar dúvida sobre emuladores?"*

### Fallback em níveis (falhas repetidas)
- **1ª falha:** Pede para o usuário reformular a pergunta com linguagem simples e dá um exemplo curto.
- **2ª falha:** Apresenta um **menu de opções numerado** na interface desktop (*1. Verificar jogo · 2. Ver especificações do PC · 3. Emuladores compatíveis · 4. Falar com atendente*).
- **3ª falha:** Apresenta a opção para o usuário acionar suporte; não envia automaticamente. O botão só confirma envio quando o handler retorna sucesso.

---

## Handoff para humano

- **Quando transferir:**
   1. Quando o usuário aciona explicitamente o botão **Escalar para Suporte Técnico**.
   2. Após falhas ou dúvidas fora da base, o Merlin pode orientar o usuário a acionar esse botão; não há envio automático nesses casos.
- **Dados enviados pelo handler:** jogo consultado, CPU, RAM, GPU, armazenamento e diagnóstico; não envia histórico nem dados pessoais.
- **Comportamento:** o botão aciona o handler IPC. Sem URL configurada ou em caso de falha, a interface informa que o chamado não foi enviado; só confirma envio após resposta HTTP de sucesso.
- **Configuração:** requer `HANDOFF_WEBHOOK_URL` com endpoint HTTPS da equipe. HTTP é aceito apenas em loopback para testes locais.

---

## Diagrama (imagem)

![Fluxograma de conversação do Merlin Stead](fluxo-merlin-stead.png)

> Legenda (ISO 5807): **Oval** = início/fim · **Retângulo** = mensagem ou ação · **Losango** = ponto de decisão · **Setas** = sentido do fluxo.

### Fonte editável do fluxo (Mermaid)
```mermaid
flowchart TD
    A(["Início: usuário entra na interface desktop"]) --> B["Boas-vindas e pergunta: qual jogo/emulador e quais as specs?"]
    B --> C{"Entendeu a mensagem?"}
    C -- "Não (1ª/2ª falha)" --> F1["Fallback em níveis: reformula ou exibe menu de opções"]
    F1 --> C
      C -- "Não (3ª falha)" --> F2["Oferece opção para acionar suporte"]
      F2 --> C
      C -- "Usuário aciona botão de suporte" --> H["Aciona handoff se endpoint estiver configurado"]
      H --> Z{"Envio confirmado?"}
      Z -- Sim --> Z1(["Confirma chamado enviado"])
      Z -- Não --> Z2(["Informa que não foi enviado"])
    C -- Sim --> D{"Já informou CPU, RAM e GPU?"}
    D -- "Não (não sabe ver)" --> D1["Fluxo alt. 1: orienta Win+R -> dxdiag e coleta specs"]
    D1 --> E["Compara hardware com requisitos mínimos e recomendados"]
    D -- Sim --> E
    E --> G{"Resultado da análise"}
    G -- "Roda tranquilo" --> G1["Informa veredito positivo + prévia e link do trailer"]
    G -- "Roda no mínimo" --> G2["Informa veredito + dicas de ajustes gráficos"]
    G -- "Não roda" --> G3["Fluxo alt. 2: explica gargalo + sugere 2 jogos leves ou emulador"]
    G -- "Jogo não encontrado" --> H
    G1 --> I{"Quer testar outro jogo?"}
    G2 --> I
    G3 --> I
    I -- Sim --> B
   I -- Não --> Z3(["Despedida e fim"])
```

---

## Estado dos fluxos na prévia

| Fluxo | Estado atual |
| :--- | :--- |
| Boas-vindas e coleta de hardware | Implementado na interface de demonstração |
| Verificação de Stardew Valley e GTA V | Implementado com dados locais simulados |
| Orientação `dxdiag` | Implementado |
| Ajustes gráficos e alternativas leves | Implementado parcialmente com texto de orientação |
| Emuladores PS1/PSP/PS2 | Implementado como orientação geral |
| Fallback em níveis | Implementado localmente no script de demonstração |
| Handoff para humano | Botão conectado ao handler IPC; envio externo depende de endpoint HTTPS configurado |
| Gemini e contexto da base | Integração de API no processo principal; uso depende de chave. JSON de 15 registros pode fornecer contexto, sem fontes/data verificadas |

Na demonstração atual, o fallback conhecido deve ser usado para jogos fora da base. O usuário deve receber uma mensagem de reformulação ou menu, nunca uma exigência fictícia de dados não disponíveis.
