# Fluxos de Conversação e Intents — Marling Stead

> **Status:** Estrutura inicial para completar na aula de **04/12 (Sexta-feira)**.

## Principais Intents (Intenções)
| Intent | Exemplo de frase do usuário | Entidades envolvidas |
| :--- | :--- | :--- |
| `saudacao` | "Oi, tudo bem?" | — |
| `informar_hardware` | "Meu PC tem um i3, 8GB de RAM e sem placa de vídeo" | `cpu`, `ram`, `gpu`, `armazenamento` |
| `verificar_compatibilidade` | "GTA V roda no meu notebook?" | `jogo`, `dispositivo` |
| `pedir_alternativa_leve` | "Me indica um jogo parecido que rode aqui" | `genero`, `hardware` |
| `consultar_emulador` | "Qual emulador de PS2 roda bem no meu PC?" | `console`, `hardware` |
| `fallback` | *(quando o assistente não entende)* | — |

## Fluxograma inicial

```mermaid
flowchart TD
    A["Usuário inicia conversa"] --> B["Saudação e pergunta: qual jogo ou emulador quer testar?"]
    B --> C{"Já informou as specs do dispositivo?"}
    C -- Não --> D["Pede CPU, RAM e GPU (ou orienta como ver no Windows)"]
    D --> E["Compara specs com requisitos do jogo/emulador"]
    C -- Sim --> E
    E --> F{"Resultado da análise"}
    F -- Roda tranquilo --> G["Informa veredito positivo + resumo/prévia informativa do jogo"]
    F -- Roda no mínimo --> H["Informa veredito + dicas de ajustes gráficos"]
    F -- Não roda --> I["Explica o gargalo + sugere 2 alternativas mais leves"]
    E -- Erro / não encontrou --> J["Fallback: pede mais detalhes ou encaminha para consulta manual"]
```

## Tratamento de erros (Fallback) e supervisão humana
- Se o usuário não souber o modelo do computador, o assistente ensina um passo rápido no Windows (ex.: `Win + R` -> `dxdiag` ou **Gerenciador de Tarefas**).
- Se o jogo não for encontrado ou houver dúvida nos requisitos, o assistente avisa claramente em vez de chutar a resposta.
