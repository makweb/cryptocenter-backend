# Graph Report - cc-backend  (2026-12-16)

## Corpus Check
- 25 files · ~20,761 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .alpine 1, .dockerignore 1)

## Summary
- 206 nodes · 301 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `237372c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.js
- pools-routes.mjs
- slipstream-core.mjs
- ops.mjs
- compliance.mjs
- Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)
- ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)
- Сводный отчёт аудита PoolsSubscription.sol
- distribute.mjs
- media-auth.mjs
- migrate.js
- backend — соцслой cryptocenter.finance
- offline-center.mjs
- Правила для нейроагентов · cryptocenter-backend
- Реестр решений · cryptocenter-backend (api.cryptocenter.finance)
- readV3Chain
- esc
- publishArticle
- CLAUDE.md
- sign

## God Nodes (most connected - your core abstractions)
1. `poolsRoutes()` - 19 edges
2. `Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)` - 8 edges
3. `ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)` - 8 edges
4. `checkPost()` - 6 edges
5. `buildEnterPlan()` - 6 edges
6. `verifyPool()` - 5 edges
7. `poolTick()` - 5 edges
8. `subscriptionStatus()` - 5 edges
9. `getFacts()` - 4 edges
10. `mediaAuth()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `poolsRoutes()` --calls--> `buildEnterPlan()`  [EXTRACTED]
  lib/pools-routes.mjs → lib/slipstream-core.mjs
- `poolsRoutes()` --calls--> `poolTick()`  [EXTRACTED]
  lib/pools-routes.mjs → lib/slipstream-core.mjs
- `poolsRoutes()` --calls--> `verifyPool()`  [EXTRACTED]
  lib/pools-routes.mjs → lib/slipstream-core.mjs
- `checkPost()` --calls--> `allowedNumbers()`  [EXTRACTED]
  lib/factory/compliance.mjs → lib/factory/facts.mjs
- `checkPost()` --calls--> `modelValues()`  [EXTRACTED]
  lib/factory/compliance.mjs → lib/factory/facts.mjs

## Import Cycles
- None detected.

## Communities (20 total, 4 thin omitted)

### Community 0 - "server.js"
Cohesion: 0.06
Nodes (16): adminCache, app, ERC20_ABI, FACTORY_ABI, ghHeaders, GR_CHAINS, NPM_ABI, PANCAKE (+8 more)

### Community 1 - "pools-routes.mjs"
Cohesion: 0.11
Nodes (30): cache, client, clientIp(), jsonSafe(), metaPublic(), poolsRoutes(), rlRead, rlWrite (+22 more)

### Community 2 - "slipstream-core.mjs"
Cohesion: 0.09
Nodes (27): BASE_STABLES, buildEnterPlan(), corridorAmounts(), CORRIDORS, DEFAULTS, eq(), ERC20_ABI, ERC20_BAL_ABI (+19 more)

### Community 3 - "ops.mjs"
Cohesion: 0.14
Nodes (15): OPS_AS_OF, opsPolicy(), rowToTask(), STATES, TARGET_KINDS, validateTarget(), buildOutreach(), OUTREACH_AS_OF (+7 more)

### Community 4 - "compliance.mjs"
Cohesion: 0.18
Nodes (14): BANNED, checkPost(), DISCLAIMER, extractNumbers(), NOISE, allowedNumbers(), CENTER, CURATED_FACTS (+6 more)

### Community 5 - "Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)"
Cohesion: 0.22
Nodes (8): 0. Что нужно приготовить (от тебя), 1. Аргументы конструктора (готовы, менять только treasury/owner), 2. Деплой через Remix (remix.ethereum.org), 3. Верификация на Basescan (чтобы был публично проверяемым), 4. Пришли Claude, 5. Что дальше сделает Claude (после твоего деплоя), Деплой контракта подписки PoolsSubscription — пошагово (делает основатель), Проверочный чек-лист перед публикой

### Community 6 - "ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)"
Cohesion: 0.22
Nodes (8): 1. Что это, 2. Экономика и параметры деплоя, 3. Инварианты безопасности (что проверять аудитору), 4. UX подписки (инварианты фронта), 5. Продление (крон) — зона основателя (паттерн berg-signer) или Gelato/Chainlink Automation, 6. Интеграция с сервисом, 7. Порядок запуска, ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)

### Community 7 - "Сводный отчёт аудита PoolsSubscription.sol"
Cohesion: 0.33
Nodes (5): FALSE-POSITIVE / без действий, MUST-FIX (до аудита, с правкой кода), NICE (не блокирует аудит; ops/фронт/ранбук), Внутренний адверсариальный аудит PoolsSubscription (панель из 3 агентов + вердикт), Сводный отчёт аудита PoolsSubscription.sol

### Community 8 - "distribute.mjs"
Cohesion: 0.40
Nodes (5): distribute(), env(), PLATFORMS, platformStatus(), vkPost()

### Community 9 - "media-auth.mjs"
Cohesion: 0.60
Nodes (3): eq(), mediaAuth(), readMediaKey()

### Community 11 - "backend — соцслой cryptocenter.finance"
Cohesion: 0.40
Nodes (4): backend — соцслой cryptocenter.finance, Дальше, Запуск, Эндпоинты (v1)

### Community 13 - "Правила для нейроагентов · cryptocenter-backend"
Cohesion: 0.50
Nodes (3): Ветки и право пуша, Граф знаний (graphify), Правила для нейроагентов · cryptocenter-backend

### Community 14 - "Реестр решений · cryptocenter-backend (api.cryptocenter.finance)"
Cohesion: 0.50
Nodes (3): 08.12.2026 (вечер) · Лёгкое обслуживание графа знаний: без extract, 16 декабря 2026 · CryptoCenter Backend на Node 22 Alpine, Реестр решений · cryptocenter-backend (api.cryptocenter.finance)

### Community 15 - "readV3Chain"
Cohesion: 0.67
Nodes (3): amountsFor(), grPrices(), readV3Chain()

### Community 16 - "esc"
Cohesion: 0.67
Nodes (3): esc(), page(), previewPage()

### Community 17 - "publishArticle"
Cohesion: 0.67
Nodes (3): ghGetFile(), ghReq(), publishArticle()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `checkPost()` connect `compliance.mjs` to `server.js`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `server.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `getFacts()` connect `compliance.mjs` to `server.js`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `pools-routes.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10873440285204991 - nodes in this community are weakly interconnected._
- **Why does `mediaAuth()` connect `media-auth.mjs` to `server.js`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Should `slipstream-core.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Should `ops.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._