# Graph Report - cryptocenter-backend  (2026-11-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 282 nodes · 433 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.85)
- Token cost: 38,668 input · 249 output

## Graph Freshness
- Built from commit: `f76f2a2d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Pools API Routes
- Subscription Contract Errors & Events
- Fastify Server Core
- Subscription Contract Audit & Spec
- Droplet Migration Decisions
- Ops Tasks & Outreach
- Content Compliance & Facts
- Agent Rules & Knowledge Graph
- Subscription Contract Permit Interface
- Social Platform Distribution
- Subscribe Flow Functions
- Media Key Authentication
- Database Migrations
- Subscription State Struct
- V3 Pool Price Reads
- HTML Preview Rendering
- GitHub Article Publishing

## God Nodes (most connected - your core abstractions)
1. `PoolsSubscription` - 47 edges
2. `poolsRoutes()` - 19 edges
3. `Внутренний адверсариальный аудит PoolsSubscription (17.07.2026)` - 12 edges
4. `Деплой контракта PoolsSubscription — пошагово (делает основатель)` - 10 edges
5. `ТЗ: контракт подписки PoolsSubscription v2 ($20/мес, USDC, Base)` - 10 edges
6. `Перенос с DO App Platform на дроплет 178.62.221.69` - 8 edges
7. `Инварианты безопасности контракта` - 8 edges
8. `backend — соцслой cryptocenter.finance (Fastify + Postgres)` - 8 edges
9. `UX подписки: инварианты фронта (permit $240, deadline ≤ 1ч, eip712Domain в рантайме)` - 7 edges
10. `Граф знаний graphify (graphify-out/graph.json, GRAPH_REPORT.md)` - 7 edges

## Surprising Connections (you probably didn't know these)
- `После деплоя: SUBSCRIPTION_CONTRACT в env бэкенда, кнопка подписки на /pools, крон charge()` --conceptually_related_to--> `Env-файл /var/www/docker/cryptocenter-backend.env (chmod 600)`  [AMBIGUOUS]
  contracts/DEPLOY-GUIDE.md → DECISIONS.md
- `Гейт: бэкенд читает isActive(wallet) перед POST /api/pools/plan (кэш 60с, fail-closed)` --conceptually_related_to--> `backend — соцслой cryptocenter.finance (Fastify + Postgres)`  [INFERRED]
  contracts/SUBSCRIPTION-SPEC.md → README.md
- `Перенос с DO App Platform на дроплет 178.62.221.69` --conceptually_related_to--> `Деплой: DO App Platform service на личном аккаунте, env DATABASE_URL`  [INFERRED]
  DECISIONS.md → README.md
- `Ранбук: pause и paidUntil, миграция при блэклисте, возврат за гонку cancel-vs-charge` --implements--> `NICE-находки: домен permit, гонка cancel/charge, висящая permit-подпись, блэклист treasury, крон, ранбук`  [INFERRED]
  contracts/SUBSCRIPTION-SPEC.md → contracts/AUDIT-INTERNAL-2026-07-17.md
- `Аргументы конструктора: USDC Base, treasury, price $20, maxPrice $50, owner` --semantically_similar_to--> `Параметры: price $20, PERIOD 30д, RENEW_WINDOW 1д, RENEW_GRACE 3д, TREASURY_DELAY 48ч, MAX_PRICE $50`  [INFERRED] [semantically similar]
  contracts/DEPLOY-GUIDE.md → contracts/SUBSCRIPTION-SPEC.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cutover переноса бэкенда на дроплет: домен, образ, база, firewall, env, проверка** — decisions_api_domain, decisions_docker_image, decisions_database_migration, decisions_db_firewall_closure, decisions_env_file, decisions_health_verification [EXTRACTED 0.95]
- **Шесть MUST-FIX внутреннего аудита PoolsSubscription, внесённые в v2** — contracts_audit_internal_2026_07_17_m1_erc1271_permit, contracts_audit_internal_2026_07_17_m2_renew_window, contracts_audit_internal_2026_07_17_m3_resume, contracts_audit_internal_2026_07_17_m4_renounce_blocked, contracts_audit_internal_2026_07_17_m5_treasury_timelock, contracts_audit_internal_2026_07_17_m6_price_cap [EXTRACTED 1.00]
- **Запуск подписки: ТЗ → внутренний аудит → деплой основателем → гейт isActive и крон** — contracts_subscription_spec_spec, contracts_audit_internal_2026_07_17_report, contracts_deploy_guide_guide, contracts_subscription_spec_isactive_gate, contracts_subscription_spec_renewal_cron [INFERRED 0.85]

## Communities (17 total, 2 thin omitted)

### Community 0 - "Pools API Routes"
Cohesion: 0.06
Nodes (57): cache, client, clientIp(), jsonSafe(), metaPublic(), poolsRoutes(), rlRead, rlWrite (+49 more)

### Community 1 - "Subscription Contract Errors & Events"
Cohesion: 0.05
Nodes (26): PoolsSubscription, AlreadyActive, NotDue, PermitFailed, PriceTooHigh, RenewOff, TimelockNotReady, ZeroAddress (+18 more)

### Community 2 - "Fastify Server Core"
Cohesion: 0.06
Nodes (18): adminCache, app, ERC20_ABI, FACTORY_ABI, ghHeaders, GR_CHAINS, NPM_ABI, PANCAKE (+10 more)

### Community 3 - "Subscription Contract Audit & Spec"
Cohesion: 0.12
Nodes (33): FALSE-POSITIVE: утечка выручки через grace, double-charge, uint64-касты, off-by-one, M1: смарт-кошельки (ERC-1271) не могут подписаться — bytes-permit + PermitFailed, M2: ежемесячный разрыв доступа — пред-окно RENEW_WINDOW, M3: после cancel() нет пути назад — resume() и событие Resumed, M4: блокировка renounceOwnership, M5: setTreasury мгновенный — proposeTreasury/executeTreasury с таймлоком 48ч, M6: charge по текущей price — снапшот priceCap, NICE-находки: домен permit, гонка cancel/charge, висящая permit-подпись, блэклист treasury, крон, ранбук (+25 more)

### Community 4 - "Droplet Migration Decisions"
Cohesion: 0.15
Nodes (19): Домен api.cryptocenter.finance (PUBLIC_BASE), Миграция БД: cryptocenter-db/defaultdb → migration_cryptocenter_20261015 в defiguru-platform-pg, Закрытие firewall старого кластера cryptocenter-db, Docker-образ cryptocenter-backend (node:22, порт 8080, stateless), Env-файл /var/www/docker/cryptocenter-backend.env (chmod 600), Форк makweb/cryptocenter-backend, ветка makweb, Проверка: /health → ok, сертификат Let's Encrypt DNS-01, Скрытая зависимость статики cryptocenter.finance от ondigitalocean-URL бэкенда (+11 more)

### Community 5 - "Ops Tasks & Outreach"
Cohesion: 0.14
Nodes (15): OPS_AS_OF, opsPolicy(), rowToTask(), STATES, TARGET_KINDS, validateTarget(), buildOutreach(), OUTREACH_AS_OF (+7 more)

### Community 6 - "Content Compliance & Facts"
Cohesion: 0.18
Nodes (14): BANNED, checkPost(), DISCLAIMER, extractNumbers(), NOISE, allowedNumbers(), CENTER, CURATED_FACTS (+6 more)

### Community 7 - "Agent Rules & Knowledge Graph"
Cohesion: 0.28
Nodes (9): Правила для нейроагентов · cryptocenter-backend (AGENTS.md), Правило: в git только graph.json и GRAPH_REPORT.md, Правило: сначала граф, потом grep, Правило: граф — карта, а не истина, Правило: обновление графа тем же PR (graphify update / extract / cluster-only), .graphifyignore — что не входит в граф, Граф знаний graphify (graphify-out/graph.json, GRAPH_REPORT.md), Зонтик BergMindset/yldx-alpha (общий AGENTS.md) (+1 more)

### Community 9 - "Social Platform Distribution"
Cohesion: 0.40
Nodes (5): distribute(), env(), PLATFORMS, platformStatus(), vkPost()

### Community 10 - "Subscribe Flow Functions"
Cohesion: 0.60
Nodes (5): _requireAllowance(), _start(), subscribe(), subscribeWithPermit(), subscribeWithPermit()

### Community 11 - "Media Key Authentication"
Cohesion: 0.60
Nodes (3): eq(), mediaAuth(), readMediaKey()

### Community 13 - "Subscription State Struct"
Cohesion: 0.50
Nodes (4): Sub, autoRenew, paidUntil, priceCap

### Community 14 - "V3 Pool Price Reads"
Cohesion: 0.67
Nodes (3): amountsFor(), grPrices(), readV3Chain()

### Community 15 - "HTML Preview Rendering"
Cohesion: 0.67
Nodes (3): esc(), page(), previewPage()

### Community 16 - "GitHub Article Publishing"
Cohesion: 0.67
Nodes (3): ghGetFile(), ghReq(), publishArticle()

## Ambiguous Edges - Review These
- `После деплоя: SUBSCRIPTION_CONTRACT в env бэкенда, кнопка подписки на /pools, крон charge()` → `Env-файл /var/www/docker/cryptocenter-backend.env (chmod 600)`  [AMBIGUOUS]
  contracts/DEPLOY-GUIDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **97 isolated node(s):** `client`, `rlRead`, `rlWrite`, `BASE_STABLES`, `ERC20_BAL_ABI` (+92 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 141 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `После деплоя: SUBSCRIPTION_CONTRACT в env бэкенда, кнопка подписки на /pools, крон charge()` and `Env-файл /var/www/docker/cryptocenter-backend.env (chmod 600)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `PoolsSubscription` connect `Subscription Contract Errors & Events` to `Subscription Contract Permit Interface`, `Subscribe Flow Functions`, `Subscription State Struct`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `client`, `rlRead`, `rlWrite` to the rest of the system?**
  _97 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pools API Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.061057692307692306 - nodes in this community are weakly interconnected._
- **Why does `backend — соцслой cryptocenter.finance (Fastify + Postgres)` connect `Droplet Migration Decisions` to `Subscription Contract Audit & Spec`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Subscription Contract Errors & Events` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._
- **Why does `Гейт: бэкенд читает isActive(wallet) перед POST /api/pools/plan (кэш 60с, fail-closed)` connect `Subscription Contract Audit & Spec` to `Droplet Migration Decisions`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._