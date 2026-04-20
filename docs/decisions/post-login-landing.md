# Post-Login Landing Path Policy

> **Template** — 到新工作後複製到 `docs/decisions/post-login-landing.md` 填入。
> **When**：Week 2 / Day 11，實作 `src/hooks/use-auth.ts` 的 `signIn` 成功分支時。

---

## Status

> Proposed / Accepted / Superseded — 填實際狀態 + 日期

## Context

登入成功後要把使用者導到哪個頁面？這是**隱性業務規則**，不能自己拍板。

相關檔案：
- `src/hooks/use-auth.ts`（`signIn` 成功後呼叫 navigate）
- `src/app/router.tsx`（`/` 的 index route 決策）
- `src/hooks/use-authority.ts`（判斷使用者是否有權限進入目標路徑）

參考：ems-board 現況 `/Users/greynia/Desktop/Job/Artifact/frontend/ems-board/src/utils/hooks/useAuth.ts:72` 用 `getFirstAuthorizedPath(permissions, redirectUrl)`。

## Questions to Resolve

- [ ] **Q1 預設首頁**：固定 `/suppliers`？還是依角色（採購 `/po`、倉管 `/warehouse`、管理員 `/admin`）？
- [ ] **Q2 Redirect URL**：若 `?redirect=/x` 存在，登入前先 cache、登入後導去 `/x`；但**必須先檢查權限**嗎？權限不足時導哪？
- [ ] **Q3 首次 vs 回訪**：第一次登入（還沒選過偏好首頁）跟回訪（有偏好）要不要分？偏好存哪（後端 user preference vs localStorage）？
- [ ] **Q4 空權限**：permission 空陣列 → 導哪？403 頁？強制登出？客服頁？
- [ ] **Q5 Deep link**：使用者 bookmark 了 `/suppliers/:id`，session 過期重登後能直接回去那張單嗎？

## Options

### Option A：Hardcoded `/suppliers`
- ✅ 最簡單、可預測、測試容易
- ❌ 新模組上線後要改 code
- ❌ 採購經理 login 看 supplier 不合理

### Option B：First-authorized-path（ems-board 現行）
- ✅ 模組新增時不動 code
- ❌ 路徑順序定義在 frontend constants，權限變更後體驗漂移
- ❌ 「第一個」的語意不等於「最重要的」

### Option C：Role → default path map（後端吐）
- ✅ BE 掌控業務邏輯、FE 單純 render
- ❌ 要跟 BE 談 contract、Week 1 Gate C 要順便問
- ❌ 新手工程師看不懂為什麼導這裡（隱藏在 API）

### Option D：User preference in Zustand persist
- ✅ 記住「使用者上次看什麼」
- ❌ 新同事還沒用過 → fallback 到哪？又回到 A/B/C

## Decision

> **選哪個？為什麼？日期？誰拍板？**

## Consequences

### Positive
-

### Negative / Trade-offs
-

### Follow-up tasks
- [ ] 實作 `resolveLandingPath(user)` 純函式 in `src/hooks/use-auth.ts`
- [ ] 寫 Vitest 覆蓋所有分支
- [ ] 在 `docs/patterns/routing.md` 記錄這個規則

## Revisit triggers

以下情況出現就要重開這份決策：
- 新增角色 / 權限 model 從 string list 改成 RBAC
- 使用者抱怨「每次登入都要自己點到想看的頁」
- Deep link 分享功能上線
