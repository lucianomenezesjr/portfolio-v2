# LM_ — Career Quest / GDD v0.1

## Escopo desta entrega

Career Quest é um minigame opcional dentro do portfólio. A experiência profissional formal fica acima e não depende do jogo. Esta primeira entrega publica somente o World 01, **The Beginning**; os mundos seguintes aparecem como planejamento bloqueado e não como conteúdo pronto.

## Core loop

Selecionar World 01 → mover e pular → adquirir `PROGRAMMING` → ativar o terminal com `E` → atravessar o obstáculo `BUG` → alcançar a saída → salvar a conclusão localmente.

## World 01

- Cenário: chegada contínua à escola técnica, laboratório de programação, laboratório de automação, vegetação e caminhos.
- Habilidades: `LOGIC`, `PROGRAMMING`, `SQL` e `AUTOMATION`.
- Obstáculo: `BUG`, com respawn no checkpoint inicial.
- Interação: habilidades independentes entram no inventário; `PROGRAMMING` exige o terminal e libera a saída.
- Vitória: saída alcançada após terminal ativo.
- Derrota: contato com BUG ou queda abaixo do kill plane; o jogador retorna ao último checkpoint sem perder habilidades.
- Controles: A/D ou setas, Espaço/W, E, Esc; controles de toque no mobile.

## Progressão prevista

World 02 (ADS), World 03 (estágio), World 04 (sistemas em operação), World 05 (engenharia aplicada) e World 06 (próximo capítulo) permanecem arquiteturalmente previstos, sem fases publicadas nesta etapa.

## Persistência

`localStorage` usa a chave `lm-career-quest-v1` e grava versão, mundos concluídos e habilidades adquiridas. Não há cadastro nem backend. O progresso não controla o acesso a currículo, projetos ou contato.

## Entrega atual

Career Quest é uma experiência inline em viewport 16:9, sem modal e sem scroll interno. Menu, mapa, gameplay e retorno ao portfólio ocupam o mesmo espaço. Apenas World 01 está disponível: The Beginning, organizado em lógica, programação, SQL e automação. O gameplay usa camadas independentes de céu, fundo, arquitetura, terreno, objetos e entidades; a imagem conceitual não é carregada como background ou tilemap. Os mundos seguintes permanecem apenas como direção futura e não aparecem como conteúdo jogável.

## Direção técnica

Phaser 3.90.0, TypeScript, Arcade Physics, câmera com dead zone, carregamento client-only via `next/dynamic`, destruição da instância no unmount e HUD editorial externo ao canvas.

## Critérios de aceite

- O jogo não inicia durante o scroll.
- O jogo só carrega ao clicar em Jogar.
- A viewport inline pode pausar, fechar e ser desmontada sem listeners persistentes.
- `PROGRAMMING` tem efeito real: sem ela, o terminal/saída permanecem bloqueados.
- A conclusão é persistida e pode ser revisitada.

## Matriz narrativa futura

As competências abaixo são direção editorial baseada na formação e no histórico profissional verificado. Permanecem bloqueadas e não são jogáveis nesta entrega.

| Mundo | Contexto | Competências previstas |
|---|---|---|
| World 02 — ADS | Formação em Análise e Desenvolvimento de Sistemas | POO, modelagem de dados, arquitetura e desenvolvimento de aplicações |
| World 03 — Estágio | Primeira experiência profissional | C#, ASP.NET, Python, FastAPI, Git e APIs REST |
| World 04 — Efetivação | Sistemas financeiros e rotinas operacionais | Integrações, workflows, schedulers, Docker e automação |
| World 05 — Evolução profissional | Dados, incidentes e segurança | BigQuery, engenharia de dados, investigação de incidentes e segurança |
| World 06 — Próximo capítulo | Engenharia aplicada | IA aplicada, LLMs, MCP, arquitetura e engenharia de produto |

World 01 representa as formações técnicas em Desenvolvimento de Sistemas (SENAI-SP) e Automação Industrial (IFSP — Campus Salto). SQL e AUTO possuem desafios próprios e efeitos jogáveis; nenhum mundo posterior é liberado como fase nesta versão.
- O jogo é opcional, responsivo e não altera o conteúdo formal.
