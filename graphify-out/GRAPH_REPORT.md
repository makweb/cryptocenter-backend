# Graph Report - cryptocenter-backend  (2026-12-18)

## Corpus Check
- 25 files · ~21,009 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .alpine 1, .dockerignore 1)

## Summary
- 275 nodes · 408 edges · 26 communities (22 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1692892`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.js
- slipstream-core.mjs
- PoolsSubscription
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
- _start
- MUST-FIX (до аудита, с правкой кода)
- charge
- schema.sql
- subscribe
- Sub

## God Nodes (most connected - your core abstractions)
1. `PoolsSubscription` - 48 edges
2. `poolsRoutes()` - 19 edges
3. `Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)` - 8 edges
4. `ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)` - 8 edges
5. `_start()` - 7 edges
6. `charge()` - 6 edges
7. `checkPost()` - 6 edges
8. `buildEnterPlan()` - 6 edges
9. `MUST-FIX (до аудита, с правкой кода)` - 6 edges
10. `subscribe()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `2. Деплой через Remix (remix.ethereum.org)` --references--> `PoolsSubscription`  [INFERRED]
  contracts/DEPLOY-GUIDE.md → contracts/PoolsSubscription.sol
- `MUST-FIX (до аудита, с правкой кода)` --references--> `subscribe()`  [INFERRED]
  contracts/AUDIT-INTERNAL-2026-07-17.md → contracts/PoolsSubscription.sol
- `3. Инварианты безопасности (что проверять аудитору)` --references--> `resume()`  [INFERRED]
  contracts/SUBSCRIPTION-SPEC.md → contracts/PoolsSubscription.sol
- `4. UX подписки (инварианты фронта)` --references--> `resume()`  [INFERRED]
  contracts/SUBSCRIPTION-SPEC.md → contracts/PoolsSubscription.sol
- `MUST-FIX (до аудита, с правкой кода)` --references--> `charge()`  [INFERRED]
  contracts/AUDIT-INTERNAL-2026-07-17.md → contracts/PoolsSubscription.sol

## Import Cycles
- None detected.

## Communities (26 total, 4 thin omitted)

### Community 0 - "server.js"
Cohesion: 0.06
Nodes (18): adminCache, app, ERC20_ABI, FACTORY_ABI, ghHeaders, GR_CHAINS, NPM_ABI, PANCAKE (+10 more)

### Community 1 - "slipstream-core.mjs"
Cohesion: 0.06
Nodes (57): cache, client, clientIp(), jsonSafe(), metaPublic(), poolsRoutes(), rlRead, rlWrite (+49 more)

### Community 2 - "PoolsSubscription"
Cohesion: 0.09
Nodes (15): PoolsSubscription, PriceTooHigh, PriceChanged, setPrice(), MAX_PRICE, pendingTreasury, pendingTreasuryAt, PERIOD (+7 more)

### Community 3 - "ops.mjs"
Cohesion: 0.14
Nodes (15): OPS_AS_OF, opsPolicy(), rowToTask(), STATES, TARGET_KINDS, validateTarget(), buildOutreach(), OUTREACH_AS_OF (+7 more)

### Community 4 - "compliance.mjs"
Cohesion: 0.18
Nodes (14): BANNED, checkPost(), DISCLAIMER, extractNumbers(), NOISE, allowedNumbers(), CENTER, CURATED_FACTS (+6 more)

### Community 5 - "Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)"
Cohesion: 0.25
Nodes (7): 0. Что нужно приготовить (от тебя), 1. Аргументы конструктора (готовы, менять только treasury/owner), 2. Деплой через Remix (remix.ethereum.org), 3. Верификация на Basescan (чтобы был публично проверяемым), 4. Пришли Claude, Деплой контракта подписки PoolsSubscription — пошагово (делает основатель), Проверочный чек-лист перед публикой

### Community 6 - "ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)"
Cohesion: 0.29
Nodes (6): 1. Что это, 2. Экономика и параметры деплоя, 5. Продление (крон) — зона основателя (паттерн berg-signer) или Gelato/Chainlink Automation, 6. Интеграция с сервисом, 7. Порядок запуска, ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)

### Community 7 - "Сводный отчёт аудита PoolsSubscription.sol"
Cohesion: 0.40
Nodes (4): FALSE-POSITIVE / без действий, NICE (не блокирует аудит; ops/фронт/ранбук), Внутренний адверсариальный аудит PoolsSubscription (панель из 3 агентов + вердикт), Сводный отчёт аудита PoolsSubscription.sol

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
Cohesion: 0.40
Nodes (4): Graphify MCP · graphify-team, Ветки и право пуша, Граф знаний (graphify), Правила для нейроагентов · cryptocenter-backend

### Community 14 - "Реестр решений · cryptocenter-backend (api.cryptocenter.finance)"
Cohesion: 0.40
Nodes (4): 08.12.2026 (вечер) · Лёгкое обслуживание графа знаний: без extract, 16 декабря 2026 · CryptoCenter Backend на Node 22 Alpine, 18.12.2026 · Командный Graphify в Codex, Реестр решений · cryptocenter-backend (api.cryptocenter.finance)

### Community 15 - "readV3Chain"
Cohesion: 0.67
Nodes (3): amountsFor(), grPrices(), readV3Chain()

### Community 16 - "esc"
Cohesion: 0.67
Nodes (3): esc(), page(), previewPage()

### Community 17 - "publishArticle"
Cohesion: 0.67
Nodes (3): ghGetFile(), ghReq(), publishArticle()

### Community 19 - "_start"
Cohesion: 0.24
Nodes (10): AlreadyActive, PermitFailed, Subscribed, _requireAllowance(), _start(), subscribeWithPermit(), subscribeWithPermit(), IFiatTokenV2_2 (+2 more)

### Community 20 - "MUST-FIX (до аудита, с правкой кода)"
Cohesion: 0.29
Nodes (8): MUST-FIX (до аудита, с правкой кода), constructor(), TimelockNotReady, ZeroAddress, TreasuryChanged, TreasuryProposed, executeTreasury(), proposeTreasury()

### Community 21 - "charge"
Cohesion: 0.25
Nodes (8): 5. Что дальше сделает Claude (после твоего деплоя), NotDue, RenewOff, Charged, Resumed, charge(), resume(), 3. Инварианты безопасности (что проверять аудитору)

### Community 22 - "schema.sql"
Cohesion: 0.36
Nodes (7): address_labels, follows, idx_follows_target, idx_labels_address, idx_watch_owner, users, watchlist

### Community 24 - "subscribe"
Cohesion: 0.50
Nodes (4): Cancelled, cancel(), subscribe(), 4. UX подписки (инварианты фронта)

### Community 25 - "Sub"
Cohesion: 0.50
Nodes (4): Sub, autoRenew, paidUntil, priceCap

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PoolsSubscription` connect `PoolsSubscription` to `Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)`, `_start`, `MUST-FIX (до аудита, с правкой кода)`, `charge`, `PoolsSubscription.sol`, `subscribe`, `Sub`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `server.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Why does `ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)` connect `ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)` to `subscribe`, `charge`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `slipstream-core.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.061057692307692306 - nodes in this community are weakly interconnected._
- **Why does `Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)` connect `Деплой контракта подписки PoolsSubscription — пошагово (делает основатель)` to `charge`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `PoolsSubscription` be split into smaller, more focused modules?**
  _Cohesion score 0.09486166007905138 - nodes in this community are weakly interconnected._
- **Should `ops.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._