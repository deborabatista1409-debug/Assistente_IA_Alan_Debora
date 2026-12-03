# Requisitos do assistente
# Merlin Stead · Dupla: Alan e Debora

## Problema e público-alvo

### Problema (claro e específico)
Pessoas que gostam de jogar no dia a dia perdem muito tempo pesquisando se um jogo ou emulador vai rodar sem travamentos no seu computador ou notebook básico — e muitas vezes acabam baixando ou comprando jogos incompatíveis por não saberem comparar seu hardware com os requisitos do jogo.

### Público-alvo
| Pergunta | Definição |
| :--- | :--- |
| **Quem usa?** | Jogadores casuais e estudantes que usam PCs, notebooks básicos ou aparelhos do dia a dia |
| **Qual o contexto?** | Em casa ou no tempo livre, antes de baixar, instalar ou comprar um jogo/emulador |
| **Em que canal?** | Chat web / navegador (ou WhatsApp, conforme plataforma escolhida na Semana 2) |
| **Familiaridade com tecnologia?** | Baixa a média (muitos não sabem identificar CPU, GPU ou ler tabelas de requisitos) |
| **Que linguagem entende?** | Simples, direta e em português, traduzindo termos técnicos (RAM, GPU, FPS) |

---

## Categoria do assistente

| Categoria | Aplicação no Merlin Stead |
| :--- | :--- |
| **Informativo (principal)** | Compara o hardware com os requisitos de jogos e emuladores, apresenta um veredito e explica o resultado. |
| **Suporte (complementar)** | Ajuda a encontrar as especificações do dispositivo, esclarece dúvidas e orienta próximos passos. |
| **Transacional** | Não se aplica: o assistente não realiza compras, reservas ou outras transações. |
| **Automação** | Não se aplica ao escopo atual: o assistente não instala jogos nem altera configurações ou drivers. |

O Merlin informa e orienta; decisões de compra e alterações no dispositivo continuam sob responsabilidade do usuário.

---

## Requisitos funcionais
1. **RF01 — Receber especificações do dispositivo:** permitir que o usuário informe CPU, memória RAM, placa de vídeo (GPU) e armazenamento, ou orientá-lo a encontrar esses dados no Windows (`Win + R` → `dxdiag`).
2. **RF02 — Verificar compatibilidade com jogos:** comparar o hardware informado com os requisitos mínimos e recomendados do jogo solicitado e retornar um veredito claro (*Roda tranquilo*, *Roda no mínimo* ou *Não recomendado*).
3. **RF03 — Sugerir ajustes e alternativas leves:** quando o jogo rodar no limite ou não rodar, explicar qual peça é o gargalo e sugerir ajustes gráficos ou pelo menos 2 jogos parecidos mais leves.
4. **RF04 — Orientar sobre emuladores:** indicar qual emulador é compatível com o dispositivo do usuário (ex.: consoles retrô mais leves vs. mais exigentes) com orientações básicas de configuração.
5. **RF05 — Apresentar prévia informativa do jogo:** exibir resumo do gênero, estilo de jogabilidade e link para trailer/gameplay oficial para jogos compatíveis.
6. **RF06 — Fallback e encaminhamento:** quando não encontrar os requisitos do jogo ou não entender a pergunta, avisar claramente o usuário e pedir mais detalhes em vez de inventar dados.

---

## Requisitos não funcionais
1. **RNF01 — Rapidez de resposta:** responder às consultas de compatibilidade em até **10 segundos** após o envio dos dados.
2. **RNF02 — Facilidade de uso:** concluir uma verificação completa (hardware + jogo + veredito) em até **4 mensagens**.
3. **RNF03 — Acessibilidade e canal:** funcionar corretamente em navegador no computador e no celular, com texto legível e linguagem simples.
4. **RNF04 — Confiabilidade:** diferenciar explicitamente na resposta o que é *requisito mínimo* e o que é *requisito recomendado*.
5. **RNF05 — Regra de negócio (LGPD e privacidade):** não solicitar nem armazenar dados pessoais sensíveis (nome completo, CPF, e-mail, localização ou arquivos pessoais).
6. **RNF06 — Regra de negócio (legalidade):** não fornecer links de pirataria, cracks ou ROMs ilegais ao orientar sobre jogos e emuladores.

---

## Prioridades (MoSCoW)

| Categoria | Significado | Funcionalidades do Merlin Stead |
| :--- | :--- | :--- |
| **Must** | Indispensável | Receber/guiar coleta de specs do PC; comparar com requisitos do jogo; dar veredito claro (*Roda / No mínimo / Não roda*); fallback seguro |
| **Should** | Importante | Sugerir ajustes gráficos e 2 alternativas mais leves quando não rodar; guia básico de emuladores compatíveis |
| **Could** | Desejável | Prévia informativa do jogo (resumo + link de trailer oficial); script local opcional para ler specs do Windows automaticamente |
| **Won't (por agora)** | Fica para depois | Prévia jogável/streaming dentro do assistente; instalação automática de jogos/drivers; integração com lojas (Steam/Epic) |

---

## Escopo: dentro e fora

### Dentro do escopo
- Análise de compatibilidade baseada nas especificações informadas (CPU, RAM, GPU, armazenamento).
- Veredito objetivo (mínimo vs. recomendado) e explicação simples de gargalos.
- Recomendações de ajustes gráficos, jogos leves alternativos e emuladores compatíveis.
- Prévia informativa (texto + link de trailer oficial).

### Fora do escopo
- Executar ou fazer streaming interativo de jogos dentro do chat.
- Baixar, instalar ou configurar automaticamente jogos, emuladores, ROMs ou drivers no computador do usuário.
- Fornecer links para downloads piratas.

---

## Limitações

| Tipo | Limitação identificada | Como tratar no projeto |
| :--- | :--- | :--- |
| **Tecnologia** | Limites de uso gratuito nas plataformas (Botpress, Flowise, Dify ou APIs de LLM) | Escolher plataforma compatível com testes locais e prompts enxutos |
| **Dados** | Requisitos de jogos mudam com atualizações e nem todo jogo está em uma base local | Deixar claro quando a resposta é estimada e focar nos jogos mais populares no protótipo |
| **Privacidade** | Risco de o usuário enviar dados pessoais sem querer (LGPD) | Pedir apenas dados técnicos de hardware (CPU, RAM, GPU) |
| **Tempo** | Prazo total de 2 semanas (até 14/12/2026) | Seguir estritamente a priorização **MoSCoW** e focar nos itens *Must* |
| **Conhecimento** | O modelo de IA pode alucinar requisitos de jogos desconhecidos | Prever **fallback** avisando quando não tiver certeza em vez de inventar |

---

## Critérios de sucesso

| Critério | Meta | Como medir |
| :--- | :--- | :--- |
| **Resolução** | Pelo menos **80%** das consultas de teste retornam veredito coerente (*Roda / Mínimo / Não roda*) sem intervenção humana | Testes conversacionais com 10+ jogos variados (Semana 2) |
| **Rapidez e fluidez** | Consulta concluída em até **4 trocas de mensagem** e resposta em até **10 segundos** | Cronômetro e contagem de turnos durante os testes |
| **Satisfação e clareza** | Nota média **≥ 4 de 5** em clareza da explicação por usuários testadores | Formulário rápido (escala 1 a 5) aplicado na validação |
