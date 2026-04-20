# nextjs-template

這是一份務實可落地的 Next.js 前端模板，用來快速啟動商業系統的後台介面。內建 App Router、JWT auth skeleton、i18n（zh-TW / en）、React Query、Zustand、MSW mock，以及 Supplier + Task 兩個 demo module 作為新模組的參考樣板。

## 版本基線

- Next.js `16.2.3`
- React `19`
- Node.js `22`
- TypeScript `5`
- Tailwind CSS `4`
- TanStack Query `5`
- Zustand `5`
- next-intl `4`
- MSW `2`
- Jest `30` + Playwright `1.59`

## 這個 Repo 目前包含什麼

- App Router + middleware-level auth guard
- i18n routing（`/zh-TW/...`、`/en/...`），語系切換
- JWT auth：login、token 刷新、`useAuth` hook
- `AuthorityCheck` component（role-based UI 隱藏）
- Layout：sidebar、header、user menu
- React Query 資料層 + Zustand store（auth、toast、UI）
- MSW mock handlers：可在 local 不接後端獨立開發
- Supplier module（list、detail、create、edit）— 新模組的完整參考樣板
- Task module（list、create）
- Zod form validation + React Hook Form
- Jest unit test + Playwright e2e
- Dockerfile（multi-stage standalone build）

## Quick Start

### 本地開發（搭配 MSW mock，不需後端）

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

預設 mock 帳號：

- `admin@example.com / password123`（ADMIN）
- `user1@example.com / password123`（USER）

### 本地開發（接真實後端）

修改 `.env.local`：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

確認後端已啟動後執行：

```bash
npm run dev
```

### Docker 建置

```bash
docker build -t nextjs-template .
docker run -p 3000:3000 nextjs-template
```

## 測試

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# E2E（需先啟動 dev server）
npm run e2e
npm run e2e:ui
```

## 延伸閱讀

- [VS Code 零到一建置教學](docs/vscode_zero_to_one_tutorial.md)
- [ADR 模板](docs/decisions/README.md)
