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

# SYSTEM v0.8.0-alpha.3 — Title System

15/12/2026: seis títulos vinculados às conquistas existentes, seleção opcional no painel e exibição no perfil. Preferência local em system-title-v1, independente dos backups existentes; se o requisito deixar de ser atendido, o título é removido. Sem XP adicional, sem dependências novas. Base alpha.2: 63/63; alpha.3: 66/66 testes Node aprovados. Navegador não testado. Exporte backups antes de publicar o conteúdo de SYSTEM na raiz ou abrir index.html localmente. Homologar seleção, recarga, revogação, mobile e offline. Classes e recompensas pendentes.

# SYSTEM v0.8.0-alpha.2 — Advanced Achievements

14/12/2026: Limit Breaker (Rank C): superar a melhor marca efetiva anterior de um exercício em outro dia, por carga ou repetições em empate de carga. Relentless (Rank B): quatro semanas consecutivas de segunda a domingo com pelo menos um treino efetivo em cada, considerando a maior sequência histórica. Seis conquistas no total, recalculadas após edição/exclusão, sem XP ou novas chaves. Datas inválidas e futuras excluídas; IDs duplicados contam uma vez. Base alpha.1: 60/60 testes; nova versão: 63/63. Navegador não testado. Exporte backups, publique o conteúdo de SYSTEM na raiz ou abra index.html localmente. Homologar as duas novas conquistas, empates, lacunas semanais, edição/exclusão, mobile e offline. Recuperação, títulos e classes ainda pendentes.

# SYSTEM v0.8.0-alpha.1 — Achievement Foundation

11/12/2026: base v0.7.0-beta.1 homologada pelo usuário em 10/12 (17/17). Quatro conquistas por sessões efetivas distintas por ID (1, 10, 50, 100), excluindo datas futuras, séries preparatórias e não classificadas. Progresso derivado do histórico completo, reversível após exclusão; sem XP, novas chaves ou dependências. Classes, títulos e recordes como conquistas ficam para etapas futuras. 60/60 testes Node aprovados (57/57 na base); navegador não testado nesta versão. Exporte backups, publique o conteúdo de SYSTEM na raiz ou abra index.html localmente. Homologar marcos, atualização após edição/exclusão, mobile, offline e preservação dos módulos anteriores.

# SYSTEM v0.7.0-beta.1 — Personal Records & Training History

10/12/2026: recordes por exercício no período (maior carga efetiva, empate por repetições e data mais antiga), histórico de sessões em ordem decrescente, filtros compartilhados. Sem novas dependências ou armazenamento. Exporte os backups antes de atualizar; publique o conteúdo de SYSTEM na raiz ou abra index.html localmente. Execute `npm test`: 57/57 aprovados em Node 22.16.0 (54/54 na base). Sintaxe JS verificada; navegador e GitHub Pages não testados. Homologação: conferir recordes, empates, filtros, sessões repetidas na mesma data, edição/exclusão, estado vazio, mobile e preservação de XP.

# SYSTEM v0.7.0-alpha.4 — Muscle Group Analytics

09/12/2026: distribuição de séries efetivas por grupo cadastrado, percentual do total e volume efetivo (carga × repetições). Barras relativas ao grupo com mais séries. Filtros inclusivos compartilhados. Cada série conta uma vez; músculos secundários não são estimados. Grupos não informados, Corpo inteiro e Outro permanecem separados. Séries preparatórias e não classificadas não entram nesta análise. Sem alterações de armazenamento ou novas dependências.

- Base: ZIP alpha.3 de 08/12, 51 testes aprovados antes da alteração.
- Validação: Node.js 22.16.0, 54/54 testes aprovados; sintaxe JS verificada. Navegador e GitHub Pages não testados nesta entrega.
- Exporte os backups do jogador e treinos; extraia o ZIP e publique o conteúdo de SYSTEM na raiz do repositório. Para uso local, abra index.html. Execute `npm test` para reproduzir a suíte.
- Homologação: confira grupos, contagens, percentuais, filtros, estado vazio, atualização após edição/exclusão, layout mobile, XP e persistência em ambos os ambientes.

# SYSTEM v0.7.0-alpha.3 — Exercise Progress

08/12/2026: evolução da maior carga efetiva diária por exercício, volume efetivo e contagem de séries. Filtros inclusivos compartilhados; nomes agrupados por caixa e espaços, sem unificar grafias diferentes. A carga segue a convenção do registro original. Sem novas dependências ou armazenamento. Execute `npm test` (51 testes aprovados). Homologação visual pendente. Exporte ambos os backups antes de atualizar.

# SYSTEM v0.7.0-alpha.2 — Daily Volume

07/12/2026: gráfico de barras de volume total e efetivo por dia, com escala comum, filtros inclusivos e atualização após alterações de treino. Apenas dias registrados; sem novas dependências ou armazenamento. Abra index.html localmente ou publique o conteúdo da pasta SYSTEM na raiz do GitHub Pages. Exporte backups antes da atualização. Execute `npm test` na raiz (48 testes aprovados nesta entrega); homologação visual pendente.

# SYSTEM v0.7.0-alpha.1.1 — Analytics CSS Hotfix

04/12/2026 — Filtros de data escuros, labels acima dos campos, botão alinhado e indicadores responsivos. JavaScript e armazenamento inalterados. 45 testes Node aprovados; homologação visual pendente. Exporte os backups antes de publicar o conteúdo da pasta SYSTEM na raiz do GitHub.

## Histórico

# SYSTEM v0.7.0-alpha.1 — Analytics Foundation

Entrega antecipada de 04/12/2026. Base: RC.1, funcionamento confirmado pelo usuário; não houve homologação individual de todos os critérios.
- Painel somente leitura com sessões, dias distintos, volume total/efetivo e séries por classificação; filtros de data inclusivos. Volume = carga registrada × repetições; séries não classificadas entram apenas no volume total.
- Atualização após alterações/importação de treinos. Sem novas chaves de armazenamento ou alterações no XP. CSS anterior preservado com estilos adicionais restritos ao painel.
- 45 testes Node aprovados (42 anteriores + 3 novos). Interface em navegador ainda não testada.
- Gráficos, recordes, grupos musculares e filtros por exercício ficam para próximas builds.
- Exporte ambos os backups antes de atualizar. Publique o conteúdo de SYSTEM na raiz do GitHub Pages ou abra index.html localmente. Execute npm test para repetir os testes.
- Commit: `Release v0.7.0-alpha.1 - Analytics foundation`.

## Histórico

# SYSTEM v0.6.0-rc.1 — Quest System

Entrega de 04/12/2026, candidata à versão final da Sprint 04.
- Base: ZIP beta.1 recuperado; CSS, módulo de treinos e chaves de armazenamento preservados.
- Correção da renovação diária com página aberta: verificação a cada 30 segundos e antes de persistir ou alterar missões. XP acumulado não é zerado.
- Registros futuros não contam para metas semanais na data consultada.
- Missões diárias continuam manuais; semanais e The Awakening integradas às sessões elegíveis; streak informativo.
- Node.js 22: 42 testes aprovados, incluindo dois novos cenários de datas futuras. Sintaxe de todos os scripts verificada. Chromium excedeu o tempo limite; interface, virada de dia em navegador e restauração integrada ainda precisam de homologação.
- Exporte os backups do jogador e dos treinos antes de atualizar. Extraia o ZIP e publique o conteúdo da pasta SYSTEM na raiz do GitHub Pages. Para uso local, abra index.html. Não há dependências externas novas. Os dois armazenamentos não têm transação atômica.
- Commit sugerido: `Release v0.6.0-rc.1 - Quest System stabilization`.

## Histórico

# SYSTEM v0.6.0-beta.1 — Special Quests & Streaks

- Base recuperada: ZIP alpha.2; CSS e chaves de armazenamento preservados.
- The Awakening: +500 XP por dez datas distintas de sessões efetivas elegíveis após ativação da integração alpha.2. Sem duplicação; exclusão ou edição pode reverter o bônus, recuperável ao atingir novamente a meta.
- Sequência informativa: dias consecutivos de treino efetivo, missão manual de treino ou recuperação registrada; inclui ontem se hoje ainda não houver atividade. Sem XP adicional.
- XP diário permanece manual. Não há meta obrigatória de treino diário.
- Execute `npm test` (Node.js); 40 testes aprovados em 03/12/2026. Sintaxe dos scripts principais verificada. Navegador e restauração integrada ainda não homologados.
- Antes de publicar, exporte os dois backups. Extraia o ZIP e envie o conteúdo de SYSTEM à raiz do repositório. Abra index.html localmente ou use GitHub Pages. Armazenamentos locais de origens distintas não são compartilhados.

## Histórico da documentação

# SYSTEM v0.6.0-alpha.2 — Workout & Quest Integration

## Entrega de 02/12/2026
- Base: alpha.1.1 CSS Hotfix, recuperada do ZIP anterior; CSS preservado.
- Sessões novas com ao menos uma série efetiva contam automaticamente para Iron Discipline, uma vez por dia. A missão manual continua disponível e não duplica a contagem semanal.
- Sessões existentes na primeira ativação, anteriores à ativação, futuras ou apenas preparatórias/não classificadas não contam. A ativação é registrada no estado do jogador.
- Salvar, editar, excluir ou importar sessões recalcula a missão semanal, inclusive semanas anteriores afetadas. A exclusão pode reverter o bônus se não houver outra atividade válida naquele dia. XP diário permanece manual.
- Exporte os dois backups antes de atualizar; restaure jogador e treinos correspondentes. Importar treinos substitui o histórico e pode alterar recompensas semanais. Não há transação atômica entre os dois armazenamentos.
- Extraia a pasta SYSTEM e publique seu conteúdo na raiz do GitHub Pages, ou abra index.html localmente. Sem novas dependências externas.
- `npm test`: 37 testes aprovados em 02/12; sintaxe dos scripts principais verificada. Navegador e publicação não testados nesta entrega.
- Pendentes: homologação integrada no navegador, missões especiais, streaks e política de restauração integrada.

## Histórico da versão anterior

# SYSTEM v0.6.0-alpha.1.1 — Weekly Quest CSS Hotfix

Prévia de 01/12/2026, baseada na v0.5.2 homologada. Não é a versão final 0.6.0.

## Hotfix visual (01/12/2026)
- Cards semanais, contraste de XP, checkbox escuro com estado marcado e foco de teclado, ajustes mobile.
- JavaScript e dados preservados; cache de CSS atualizado.
- 33/33 testes automatizados aprovados novamente no hotfix. A tentativa de abrir Chromium excedeu o tempo limite; homologação visual pendente.

## Novidades
- Missões semanais: cinco dias distintos com a missão manual de treino concluída (+300 XP), dois dias de recuperação registrados (+100 XP). Semana começa na segunda-feira.
- Recompensa automática única por objetivo e semana; desmarcar atividade do dia pode reverter o bônus.
- Missões diárias antigas e seus valores mantidos. Não há integração automática com sessões nesta prévia.
- O dia atual pode contar se a missão manual já estiver marcada; dias anteriores à atualização não são reconstruídos.
- Estado semanal incluído no backup do jogador; importar substitui o estado, não mescla. Exporte também o backup de treinos.
- Abra index.html localmente ou publique os arquivos da pasta SYSTEM na raiz do GitHub Pages. Faça backup antes de atualizar.
- Execute `npm test` (Node.js); 33 testes aprovados nesta entrega, sem teste visual em navegador.
- Pendentes: integração com sessões, missões especiais, streaks, testes de interface e importação integrada.

## Documentação histórica da base v0.5.2

# SYSTEM v0.5.2 — Workout Sessions

Aplicativo de acompanhamento de treinos inspirado na progressão RPG de Solo Leveling. HTML, CSS e JavaScript, com camada local compatível com os componentes Materialize utilizados. Prazo previsto para a versão 1.0: 31/12/2026.

## Novidades da v0.5.2 (26/11/2026)
- Sessões com múltiplos exercícios, grupo muscular, observações e séries individuais.
- Classificação preparatória, efetiva ou não classificada; volume total e efetivo calculados por carga × repetições. Informe a carga total utilizada (para halteres, some os dois quando usados simultaneamente).
- Migração automática dos registros v1 para sessões individuais, sem apagar a chave antiga. Séries antigas ficam não classificadas; não é possível inferir sua intensidade. O volume mantém a convenção de carga original.
- Backup de treinos v2, com leitura de backups v1 e v2. A importação substitui as sessões atuais após confirmação. Não há sincronização retroativa com versões antigas.
- Nenhuma alteração na lógica de jogador, XP ou missões.

## Publicação no GitHub Pages
1. Exporte os backups do jogador e dos treinos antes de atualizar.
2. Extraia o ZIP e abra a pasta `SYSTEM`.
3. Envie o conteúdo dessa pasta para a raiz do repositório, substituindo os arquivos correspondentes e preservando `css/` e `js/`.
4. Faça o commit `Release v0.5.2 - Workout Sessions`.
5. Em Settings → Pages, confirme a branch de publicação (normalmente `main`) e a pasta `/ (root)`.
6. Aguarde o deploy e abra https://lipetocode.github.io/systemSoloLeveling/ . Confira a versão no cabeçalho e rodapé. Se necessário, recarregue sem cache.

## Execução local e armazenamento
Abra `index.html` diretamente no navegador. Não é necessário instalar dependências para executar ou hospedar. A camada visual local não distribui o Materialize original; os ícones são substituições Unicode. Não há dependências de CDN.

Os dados ficam no localStorage do navegador. `file://` e `https://` não compartilham armazenamento. Exporte **EXPORTAR BACKUP** (jogador) e **EXPORTAR TREINOS** (registros) separadamente antes de mudar de origem, navegador ou caminho local. Importe cada arquivo pelo controle correspondente; a importação de treinos substitui os registros atuais após confirmação. Confira os dados antes de descartar os backups.

## Registro de treinos
Informe data e nome da sessão, adicione exercícios e séries, selecione o grupo muscular e o tipo de cada série. Salve a sessão para persistir os dados. É possível editar, excluir e exportar/importar sessões. Limites: 300 sessões, 30 exercícios por sessão, 30 séries por exercício. A sessão não concede XP automaticamente. O volume é um indicador de carga externa, não uma medida direta de hipertrofia. Rascunhos não salvos não persistem após recarregar.

## Testes e homologação
Execute `npm test` com Node.js 22 ou compatível. Os testes de negócio não substituem a validação visual. Confira cadastro, edição, exclusão, persistência, backup, XP e layout em desktop e celular. A publicação remota deve ser homologada após o deploy.

## Estrutura
- `index.html`: página principal.
- `css/style.css`: interface clássica e hotfix de treinos.
- `css/local-ui.css`: componentes visuais locais.
- `js/system-classic.js`: jogador, XP e missões.
- `js/workouts.js`: registro de treinos e backup próprio.
- `js/local-ui.js`: controles locais.
- `js/modules/`, `js/app.js`, `tests/`: fontes modulares e testes; não carregados pela página principal.
