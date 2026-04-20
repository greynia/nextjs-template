# GWT -> React SCM Refactor 30-Day Plan (Next.js)

> 目標：在新公司用 Next.js 建立可延展的 SCM 前端骨架。
> 這份是 `Next.js App Router` 版本，適用於 Week 1 Gate A 明確確認「公司要 Next.js」時。

---

## 1. Next.js 版本的定位

這份 plan 採用的不是「重度 RSC / server actions 專案」，而是：

- App Router
- middleware / `proxy.ts`
- server-side auth shell
- page 內容仍以 client-heavy 為主

一句話定位：

**Next.js 用到 middleware 層與 SSR auth shell，但不把整個 SCM 後台硬做成 RSC-first。**

---

## 2. 已確認的 Next.js 決策

這 5 題視為已拍板前提，不在 Week 2 重新辯論：

- Auth guard：Hybrid
- `use client` 邊界：layout 做 server-side auth fetch，page 內容全 client
- Testing：Jest + MSW
- i18n：next-intl
- 部署：Node server on nginx / ECS / Cloud Run

對應含義：

- 不是把 Next.js 當成純 SPA 換殼
- 也不是為了追求 server actions 而增加不必要複雜度

---

## 3. 骨架借鑒方向

### 3.1 主要借鑒項目

從既有前端 codebase 借鑒以下模式（不直接複製整份，依情境 adapt）：

- `proxy.ts`（middleware auth gate）
- `base-service.ts` / `api-service.ts`（HTTP 層）
- `auth.service.ts` / `auth-store.ts`（auth 狀態）
- `useAuth` / `useAuthority` hook 結構
- `next-intl` 基礎設定
- Jest / MSW / test utilities 配置

### 3.2 UI 與互動模式

從企業後台 codebase 借鑒（只借模式，不直接照抄結構）：

- layout / menu / 後台資訊架構
- authority check 的互動模式
- form / table 在企業後台常見的體感與 UX

### 3.3 明確不繼承的內容

不要直接搬：

- Redux
- 過度 generic 的 wrapper
- 舊 route config 結構
- 未驗證會重用的 abstraction

---

## 4. Open Gates

除了 Gate A 已經決定是 Next.js，其餘仍需在 Week 1 釐清。

| Gate | 問題 | Owner | 影響 |
|---|---|---|---|
| B API shape | RPC / REST facade / FE mapper | BE Lead | service layer 與 mapper |
| C Permission model | string list / role / policy / ABAC | SA | authority API |
| D Auth contract | cookie / token / refresh 規則 | SA | proxy / layout / interceptor |
| E Deploy target | 代理、cookie domain、CORS | DevOps | SSR 與部署 |
| F Pilot module | 第一個 module 是否真的是 Supplier | Tech Lead + PM | 骨架代表性 |
| G UI foundation | 公司是否已有既定 UI 基建 | Frontend Lead | Mantine 是否成立 |
| A.1 Next version | 是否鎖 Next.js 16+ | Tech Lead | `proxy.ts` / App Router 細節 |
| A.2 i18n URL | 是否需要 locale prefix | PM / Frontend Lead | next-intl routing |
| A.3 API proxy | `/api/*` 代理規則由誰維護 | DevOps / Frontend Lead | dev / prod 行為一致性 |

---

## 5. Auth 三層邊界

這份 plan 最重要的固定規則。

### 5.1 `proxy.ts`

只做 coarse gate：

- 判斷 public path
- 判斷 session / cookie 是否存在
- 未登入時把 protected route 導回 login

不要在這層做：

- `/me` API 呼叫
- 細粒度 permission 判斷
- 複雜 redirect 決策

### 5.2 Server layout

只做：

- `/me` hydration
- 首屏 auth shell 建立
- 在可接受範圍內避免 protected content flash

不要在這層做：

- 所有 action-level 權限判斷
- 過多業務資料預抓

### 5.3 Client interceptor

只做：

- session 過期後的 401 cleanup
- clear auth store
- 導回 login

不要讓它與 `proxy.ts` 搶主導權。

---

## 6. Week 0 - 入職前

目標：理解 Next.js 深度與實作邊界，不預先寫公司產品碼。

### 6.1 準備內容

- App Router mental model
- `proxy.ts` 與 client interceptor 的分工
- `next-intl`
- Jest + MSW 在 Next.js 的測試方式
- Mantine 在 App Router 的 SSR 注意事項

### 6.2 Sandbox dry run

只做私人沙盒：

- login
- protected shell
- `/me` hydration
- placeholder page
- Jest / Playwright smoke

成功標準：

- login -> dashboard shell -> placeholder module -> logout

---

## 7. Week 1 - Discovery

與 Vite 版相同，但要多做 Next.js 特有排雷。

### 7.1 必做事項

- Gate B-G 問清楚
- 確認 Next.js 版本與代理規則
- 確認 cookie domain / SSR 讀 cookie 方式
- 確認 design system 是否已有既定方向

### 7.2 Bootstrap proof

這週可以做 repo / infra 排雷，但不寫正式 feature code：

- install
- run dev
- run test
- 檢查 CI / registry / Node version

---

## 8. Week 2 - Skeleton

目標：

- login / logout / auth shell 打通
- `proxy.ts`、server layout、client interceptor 各就各位
- i18n / mock / test / placeholder module 可跑

### 8.1 建議骨架

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── (auth)/login/
│   │   └── (dashboard)/{module}
│   ├── layout.tsx
│   └── not-found.tsx
├── components/
├── hooks/
├── services/
├── stores/
├── lib/
├── i18n/
├── features/
└── mocks/
```

### 8.2 Week 2 最低完成項

- `proxy.ts`
- `base-service.ts`
- `api-service.ts`
- `auth.service.ts`
- `auth-store.ts`
- `useAuth`
- `useAuthority`
- `app/layout.tsx`
- `[locale]/layout.tsx`
- `(auth)/login/page.tsx`
- `(dashboard)/layout.tsx`
- placeholder module page
- Jest / MSW / Playwright 基礎

### 8.3 Week 2 驗收

- 未登入進 protected route 會被擋
- login 成功後能進 dashboard shell
- refresh 後 auth shell 正常
- logout 可清掉狀態
- placeholder module route 可進
- Jest / Playwright smoke 可跑
- 無明顯 hydration mismatch

---

## 9. Week 3 - Pilot Module PoC

與 Vite 版原則相同，但檔案位置改為 App Router。

PoC 必須驗證：

- list
- create
- detail / edit
- URL-driven filter
- permission gate
- dirty form policy
- API error mapping

原則不變：

- 先跑一個代表性 module
- 抽 pattern，不抽幻想中的 framework

---

## 10. Week 4 - Pattern Consolidation

保留與 Vite 版相同的 pattern 抽法：

- 抽真正重複的
- 不抽只在一個 module 出現的

建議產出：

- `docs/patterns/file-tree.md`
- `docs/patterns/query-keys.md`
- `docs/patterns/mutation-invalidate.md`
- `docs/patterns/form-reset.md`
- `docs/patterns/permission-guard.md`
- `docs/patterns/error-handling.md`

---

## 11. ADR 暫停點

與 Vite 版相同。

- 登入後 landing path：
  [post-login-landing.md](../decisions/post-login-landing.md)
- dirty-data reset：
  [dirty-data-policy.md](../decisions/dirty-data-policy.md)
- permission API shape：
  [permission-api.md](../decisions/permission-api.md)

---

## 12. 特別注意事項

### 12.1 不要把 Next.js 複雜度用滿

這個專案的核心是 SCM 後台重構，不是展示 RSC 技巧。

### 12.2 不要讓三層 auth 互相打架

如果出現 redirect loop、double fetch、權限判斷漂移，先停下來畫流程圖。

### 12.3 不要太早抽 server/client 共用 abstraction

先把 dashboard shell 與第一個 module 跑順，再談更深的封裝。

---

## 13. 成功標準

30 天後至少要有：

- 一個可跑的 Next.js skeleton
- 一個端到端 pilot module
- 一條清楚的 auth / permission / API 分層
- 一組可持續沿用的 module pattern
- 一組 ADR 與 pattern docs

一句話版本：

這份 plan 的目標不是把 Next.js 用到最深，而是剛好用到能替 SCM 後台骨架帶來最大穩定性與最小重工的位置。
