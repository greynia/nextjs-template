# VS Code 零到一建置教學

## 目標

這份文件說明如何在 VS Code 環境下，從零開始建置、啟動、測試、並延伸這份 Next.js template。

## 工具版本

建議版本基線如下：

- VS Code：最新版 stable
- Node.js：`22`（建議用 nvm 管理）
- npm：隨 Node.js 附帶
- Docker Desktop：最新版 stable（若需 Docker 建置或接 springboot-template 後端）

## VS Code 外掛

請在 VS Code 安裝以下外掛：

- `dbaeumer.vscode-eslint`
  ESLint 即時提示，對齊 `eslint.config.mjs` 規則。
- `esbenp.prettier-vscode`
  若專案採用 Prettier 格式化。
- `bradlc.vscode-tailwindcss`
  Tailwind CSS 類別補全與提示。
- `ms-vscode.vscode-typescript-next`
  最新 TypeScript 語言支援。
- `ms-azuretools.vscode-docker`
  Dockerfile 與 Compose 編輯支援。
- `ms-playwright.playwright`
  Playwright e2e test runner 整合。

## 安裝 Node.js 22

建議用 nvm 管理 Node 版本：

```bash
nvm install 22
nvm use 22
node -v   # 預期 v22.x.x
```

## 在 VS Code 開啟本 Repo

1. 開啟 VS Code
2. 選擇 `File -> Open Folder...`
3. 選取 repo 根目錄 `nextjs-template`
4. 等待 ESLint、TypeScript language server 初始化完成

## 專案結構

```
src/
  app/          App Router pages（[locale] 為 i18n routing 根）
  components/   跨 feature 共用元件（layout、ui、providers）
  features/     feature 模組（supplier、task）
  hooks/        全域 hooks（useAuth、useAuthority）
  i18n/         next-intl routing 設定與語系 messages
  lib/          底層 utility（api-service、base-service、api-error）
  mocks/        MSW handlers 與 mock data
  services/     auth service
  stores/       Zustand stores（auth、toast、ui）
  types/        全域型別定義
docs/
  decisions/    ADR 模板（Week 2–3 填入）
  plans/        30 天計畫（個人工作文件，不納入版控）
```

## package.json 的核心依賴

目前已包含：

- `next` — App Router framework
- `react` / `react-dom` — React 19
- `next-intl` — i18n routing 與翻譯
- `@tanstack/react-query` — server state management
- `zustand` — client state management
- `axios` — HTTP client
- `react-hook-form` + `@hookform/resolvers` — 表單管理
- `zod` — schema validation
- `@radix-ui/*` — headless UI primitives
- `msw` — API mock（開發與測試共用）
- `jest` + `@testing-library/react` — unit test
- `@playwright/test` — e2e test
- `tailwindcss` — CSS utility framework

## 本地啟動專案

### 第一步：安裝依賴

```bash
npm install
```

### 第二步：設定環境變數

```bash
cp .env.local.example .env.local
```

`.env.local` 的主要設定：

- `NEXT_PUBLIC_API_BASE_URL`：後端 base URL，本地 mock 模式下可留空或設 `http://localhost:8080`

### 第三步：啟動 dev server

```bash
npm run dev
```

預設在 `http://localhost:3000`。

### MSW Mock 模式

Template 預設在 dev 環境啟動 MSW（Mock Service Worker），不需要後端即可使用完整 UI。

預設 mock 帳號：

- `admin@example.com / password123`（ADMIN 角色）
- `user1@example.com / password123`（USER 角色）

Mock handlers 位置：`src/mocks/handlers/`

若要切換為真實後端，將 `NEXT_PUBLIC_API_BASE_URL` 設為後端位址，並關閉 MSW provider。

## 跑測試

### Unit tests

```bash
npm test
```

### Watch mode

```bash
npm run test:watch
```

### E2E（Playwright）

先啟動 dev server，再執行：

```bash
npm run e2e
```

或使用 Playwright UI：

```bash
npm run e2e:ui
```

## 如何新增新 Feature Module

請以 `src/features/supplier/` 為範本。

### 第一步：建立 feature 目錄結構

```
src/features/<module>/
  components/   UI 元件
  hooks/        useXxxList、useXxxDetail、useXxxMutation
  services/     xxx.service.ts（API 呼叫）
  types/        xxx.ts（DTO 型別）
  validations/  xxx.schema.ts（Zod schema）
```

### 第二步：新增 pages

在 `src/app/[locale]/(dashboard)/<module>/` 下新增：

- `page.tsx`（list）
- `new/page.tsx`（create）
- `[id]/page.tsx`（detail）
- `[id]/edit/page.tsx`（edit）

### 第三步：新增 MSW handlers

在 `src/mocks/handlers/` 下新增 `<module>.ts`，並加入 `src/mocks/handlers/index.ts`。

新增 mock data 到 `src/mocks/data/<module>.ts`。

### 第四步：新增 nav 連結

在 `src/components/layout/nav-items.ts` 加入新模組的 nav entry。

### 第五步：新增 i18n 翻譯

在 `src/i18n/messages/zh-TW.json` 與 `src/i18n/messages/en.json` 加入對應翻譯 key。

## API Proxy 設定

`next.config.ts` 已設定 rewrite，將 `/api/*` 請求代理到後端：

```ts
source: "/api/:path*",
destination: "http://localhost:8080/api/:path*",
```

若後端 port 不同，修改 `destination` 即可。

## Docker 建置

```bash
docker build -t nextjs-template .
docker run -p 3000:3000 nextjs-template
```

若搭配 `springboot-template` 一起啟動，參考該 repo 的 `docker-compose.yml`，將 frontend service 加入。

## 建議的第一天流程

1. 安裝 Node.js 22、VS Code 外掛
2. 用 VS Code 開啟這個 repo
3. 執行 `npm install && cp .env.local.example .env.local`
4. 執行 `npm run dev`
5. 用 `admin@example.com / password123` 登入
6. 以 `src/features/supplier/` 為第一個業務模組的參考樣板

## 常見問題

- **MSW service worker 沒有啟動**：確認 `public/mockServiceWorker.js` 存在，若沒有請執行 `npx msw init public/`。
- **型別錯誤但 code 看起來正確**：重啟 VS Code TypeScript server（`Cmd+Shift+P` → `TypeScript: Restart TS Server`）。
- **`npm run dev` port 被占用**：`PORT=3001 npm run dev`。
- **e2e 測試找不到元素**：確認 dev server 已在 `http://localhost:3000` 啟動，且 MSW mock 已初始化。
