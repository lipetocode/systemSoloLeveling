## 30/12/2026 — Revisão de homologação final (v0.8.0-alpha.4)

- Base: SYSTEM-29-12.zip, CRC íntegro. Node.js v22.16.0: 80/80 testes aprovados, zero falhas ou ignorados; 20/20 arquivos JS/CJS/MJS com sintaxe válida; 9/9 referências locais de scripts e CSS existentes (parâmetros de consulta desconsiderados na inspeção estática).
- Homologação integrada de 21/12: 18/18 informados pelo usuário. O ZIP recuperado não contém as 16 artes definitivas. Busca pública sem correspondência exata; Git remoto bloqueado por DNS. Não houve teste em navegador nem publicação.
- Revisão exclusivamente documental. Manter alpha.4 até reconciliar a base remota, confirmar artes, testar file:// e GitHub Pages e obter aceite final. Exportar backups antes de atualizar. Não sobrescrever uma versão remota mais recente.

## 29/12/2026 — Gate de lançamento (v0.8.0-alpha.4)

- Base recuperada: SYSTEM-28-12.zip; CRC íntegro. Node.js v22.16.0: 80/80 testes aprovados, zero falhas ou ignorados; 20 arquivos JS/CJS/MJS com sintaxe válida. As 9 referências locais de scripts e folhas de estilo do index.html existem no pacote (verificação estática, não teste de navegador).
- Revisão exclusivamente documental. Homologação de 21/12: 18/18 informados pelo usuário; artes definitivas ausentes no ZIP local. Busca pública sem correspondência exata e Git remoto bloqueado por DNS. Não houve teste de navegador nem publicação.
- Decisão: manter alpha.4; não promover a RC ou 1.0 sem reconciliar o código remoto e as artes, testar file:// e GitHub Pages e obter aceite final. Exportar backups antes de atualizar.

## 28/12/2026 — Avaliação de lançamento (v0.8.0-alpha.4)

- Base recuperada: SYSTEM-25-12.zip. Node.js v22.16.0: 80/80 testes aprovados, zero falhas ou ignorados; sintaxe de 20 arquivos JS/CJS/MJS aprovada.
- Revisão exclusivamente documental. Homologação de 21/12: 18/18 informados pelo usuário. As 16 artes não constam no pacote local; comparação remota bloqueada por DNS. Navegador e GitHub Pages não retestados.
- Release Candidate não liberado. Antes de publicar, reconciliar a base remota, confirmar artes e executar homologação final com backup e restauração. Não sobrescrever arquivos remotos mais recentes.

## 25/12/2026 — Encerramento dos testes integrados (v0.8.0-alpha.4)

- Base: SYSTEM-24-12.zip, integridade CRC confirmada. Node.js v22.16.0: 80/80 testes aprovados, zero falhas ou ignorados; sintaxe de 20 arquivos JS/CJS/MJS aprovada.
- Revisão documental, sem alterações funcionais. Homologação de 21/12: 18/18 informados pelo usuário. As 16 artes definitivas não estão no ZIP local; comparação remota bloqueada por DNS. Navegador não retestado.
- Release Candidate condicionado à reconciliação com a versão remota, confirmação das artes e validação final. Exportar backups antes de atualizar; não sobrescrever arquivos remotos mais recentes.

## 24/12/2026 — Revalidação pré-release (v0.8.0-alpha.4)

- Base recuperada: SYSTEM-2312.zip (23/12). Node.js v22.16.0: `npm test`, 80/80 aprovados, zero falhas ou testes ignorados. Sintaxe dos arquivos JavaScript e testes verificada com `node --check`.
- Revisão exclusivamente documental; código, CSS e testes preservados. Homologação do usuário de 21/12: 18/18; as 16 artes não estão no pacote local. Git remoto inacessível por DNS; navegador e GitHub Pages não retestados.
- Não sobrescrever uma versão remota mais recente. Exportar backups e reconciliar as artes antes da publicação definitiva.

## 23/12/2026 — Regressão de classes (v0.8.0-alpha.4)

- Dois novos testes: bloqueio de escolhas após redução de nível nas três famílias e sequência obrigatória de escolhas para jogadores antigos de nível alto. 80/80 testes Node aprovados.
- Código funcional, CSS e armazenamento inalterados. Homologação integrada de 21/12: 18/18 informados pelo usuário; artes definitivas ainda ausentes no pacote local. Comparação remota bloqueada por DNS; navegador não retestado.
- Antes de publicar, conferir a versão remota e exportar backups. Atualização limitada a testes e documentação.

## 22/12/2026 — Consolidação documental da v0.8.0-alpha.4

- Homologação integrada informada pelo usuário em 21/12: 18/18 critérios aprovados, incluindo navegador, GitHub Pages, mobile, persistência e backups.
- Divergência: o usuário aprovou as 16 artes, mas o ZIP local auditado não contém assets/classes nem arquivos WebP. A entrega visual permanece sem comprovação técnica; não substituir uma eventual versão remota mais recente por este pacote.
- Regressão local em 22/12: 78/78 testes Node aprovados; sintaxe dos arquivos JS verificada. Nenhum código funcional alterado. Comparação remota indisponível por falha DNS; navegador não retestado nesta edição.
- Antes de publicar, exportar backups e conferir se a branch main possui arquivos mais recentes. Atualização exclusivamente documental.

## v0.8.0-alpha.4 — Class Awakening (17/12/2026)

Motor de classes e seleção básica no perfil: Iniciante até 10, escolha primária a partir de 11, especialização a partir de 25 e classe suprema a partir de 51. Escolhas confirmadas e armazenadas em classChoice no estado do jogador, incluído no backup existente. Classes antigas não são convertidas automaticamente: escolha novamente quando elegível. Redução de nível por reversão de XP altera a classe exibida, mas preserva escolhas. Sem alteração de XP ou atributos. Artes e interface cinematográfica pendentes. 78/78 testes Node 22.16.0 aprovados (7 novos testes do motor); navegador, backup completo e GitHub Pages ainda não homologados. Exporte jogador e treinos antes de atualizar; publique o conteúdo da pasta SYSTEM na raiz do repositório ou abra index.html localmente.

## v0.8.0-alpha.3.2 — Achievement CSS Hotfix (15/12/2026)

Painel de conquistas com grade responsiva (3/2/1 colunas), sem rolagem interna, seletor escuro, barras em gradiente e título equipado em dourado. CSS isolado; JavaScript e armazenamento inalterados. 71/71 testes Node aprovados; validação visual em navegador pendente.

## v0.8.0-alpha.3.1 — Auto Equip Titles (15/12/2026)

Novos títulos são equipados automaticamente. Em desbloqueios simultâneos, maior Rank vence; empate: maior requisito numérico, depois ID. A primeira abertura preserva um título válido já equipado; sem título válido, equipa o melhor disponível. Escolhas manuais (inclusive Sem título) persistem até uma conquista inédita. Títulos já vistos não voltam a ser equipados automaticamente após revogação e reconquista. A chave local `system-title-seen-v1` registra os títulos vistos; não integra o backup atual. Sem alterações em XP, atributos ou CSS.

## 0.8.0-alpha.3 — 2026-12-15

15/12/2026: seis títulos vinculados às conquistas existentes, seleção opcional no painel e exibição no perfil. Preferência local em system-title-v1, independente dos backups existentes; se o requisito deixar de ser atendido, o título é removido. Sem XP adicional, sem dependências novas. Base alpha.2: 63/63; alpha.3: 66/66 testes Node aprovados. Navegador não testado. Exporte backups antes de publicar o conteúdo de SYSTEM na raiz ou abrir index.html localmente. Homologar seleção, recarga, revogação, mobile e offline. Classes e recompensas pendentes.

## 0.8.0-alpha.2 — 2026-12-14

14/12/2026: Limit Breaker (Rank C): superar a melhor marca efetiva anterior de um exercício em outro dia, por carga ou repetições em empate de carga. Relentless (Rank B): quatro semanas consecutivas de segunda a domingo com pelo menos um treino efetivo em cada, considerando a maior sequência histórica. Seis conquistas no total, recalculadas após edição/exclusão, sem XP ou novas chaves. Datas inválidas e futuras excluídas; IDs duplicados contam uma vez. Base alpha.1: 60/60 testes; nova versão: 63/63. Navegador não testado. Exporte backups, publique o conteúdo de SYSTEM na raiz ou abra index.html localmente. Homologar as duas novas conquistas, empates, lacunas semanais, edição/exclusão, mobile e offline. Recuperação, títulos e classes ainda pendentes.

## 0.8.0-alpha.1 — 2026-12-11

11/12/2026: base v0.7.0-beta.1 homologada pelo usuário em 10/12 (17/17). Quatro conquistas por sessões efetivas distintas por ID (1, 10, 50, 100), excluindo datas futuras, séries preparatórias e não classificadas. Progresso derivado do histórico completo, reversível após exclusão; sem XP, novas chaves ou dependências. Classes, títulos e recordes como conquistas ficam para etapas futuras. 60/60 testes Node aprovados (57/57 na base); navegador não testado nesta versão. Exporte backups, publique o conteúdo de SYSTEM na raiz ou abra index.html localmente. Homologar marcos, atualização após edição/exclusão, mobile, offline e preservação dos módulos anteriores.

## 0.7.0-beta.1 — 2026-12-10
- Recordes de carga efetiva por exercício e histórico analítico de sessões.
- Filtros compartilhados, estados vazios e limpeza em erro.
- Três testes adicionais; 57/57 aprovados. Homologação em navegador pendente.

## 0.7.0-alpha.4 — 2026-12-09
- Distribuição muscular por séries efetivas, percentual e tonelagem.
- Filtros compartilhados e estado vazio; reutilização do CSS existente.
- Três novos testes; 54/54 aprovados. Homologação visual pendente.

## 0.7.0-alpha.3 — 2026-12-08
- Seletor de exercício e gráfico de carga máxima efetiva diária.
- Volume efetivo e séries por dia; três novos testes.
- Sem alterações nos módulos de jogador, missões e treinos.

# Atualização 0.7.0-alpha.2 — 2026-12-07

- Volume diário total e efetivo, filtros compartilhados e estado vazio.
- Três testes de agregação, filtros e reconciliação.
- Sem mudanças no motor de missões ou armazenamento.

# Changelog

## 0.7.0-alpha.1.1 — 2026-12-04
- Correção visual dos filtros e cards analíticos, com layout responsivo.
- JavaScript preservado; 45 testes aprovados. Homologação visual pendente.

## 0.7.0-alpha.1 — 2026-12-04
- Painel analítico somente leitura e filtros de período.
- Três novos testes; 45 aprovados.
- Sem mudanças no motor de missões, treinos ou armazenamento.
- Homologação visual pendente.

## 0.6.0-rc.1 — 2026-12-04
- Renovação diária com página aberta e antes de alterações.
- Exclusão de datas futuras da contagem semanal.
- Dois novos testes; 42 aprovados. CSS e módulo de treinos preservados.
- Candidata à homologação; Chromium excedeu o tempo limite.

## 0.6.0-beta.1 — 2026-12-03
- Missão especial The Awakening com recompensa reversível de 500 XP por dez dias elegíveis.
- Sequência informativa incluindo recuperação; sem bônus adicional.
- Três testes novos; 40 aprovados. CSS preservado; homologação em navegador pendente.

## 0.6.0-alpha.2 — 2026-12-02
- Integração de sessões efetivas com missão semanal, sem duplicação com missão manual.
- Reavaliação após alterações e importação; exclusão de sessões preexistentes na ativação.
- Quatro testes novos; 37 aprovados. CSS preservado; validação no navegador pendente.

## 0.6.0-alpha.1.1 — 2026-12-01
- Hotfix CSS localizado nas missões semanais e recuperação.
- Sem alterações no JavaScript ou armazenamento.
- Atualização de versão e cache.

## 0.6.0-alpha.1 — 2026-12-01
- Adicionado motor semanal com dois objetivos e registro de recuperação.
- Preservadas missões diárias existentes, interface de treinos e chaves de armazenamento.
- Adicionados cinco testes unitários; 33 testes aprovados no total.
- Pendente integração automática com sessões e homologação no navegador.

## 0.5.2
- Base Workout Sessions homologada pelo usuário em 30/11/2026.
