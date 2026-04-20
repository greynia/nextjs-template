# Permission Check API Shape

> **Template** — 到新工作後複製到 `docs/decisions/permission-api.md` 填入。
> **When**：Week 2 / Day 10，實作 `src/components/route-guards/AuthorityCheck.tsx` + `src/hooks/use-authority.ts` 時。
> **Depends on**：Gate C（Week 1 discovery）要先確認後端回的 permission 形狀。

---

## Status

> Proposed / Accepted / Superseded — 填實際狀態 + 日期

## Context

權限檢查會在 3 個層級出現：

1. **Route level**：`ProtectedRoute` → 未認證 → `/login`
2. **Page level**：`AuthorityCheck` 包整頁 → 無權限 → `/403`
3. **Action level**：`AuthorityCheck` 包 button → 無權限 → hide / disable

問題是：**這三層共用同一個 API 還是拆成不同 hook？「權限」的資料形狀又是什麼？**

相關檔案：
- `src/components/route-guards/AuthorityCheck.tsx`
- `src/hooks/use-authority.ts`
- `src/stores/auth-store.ts`（存 user + permissions）
- `src/app/router.tsx`（route level 使用）

參考：
- ems-board 做法：`authority: string[]`（permission key list），用 `array.some(p => required.includes(p))` 做 matching — `/Users/greynia/Desktop/Job/Artifact/frontend/ems-board/src/utils/hooks/useAuthority.ts`
- `docs/templates/react_scm_refactor_playbook.md` §3.4（權限矩陣格式）

## Prerequisite: Gate C Answer

> Week 1 discovery 問到的答案**填這裡**，其他 Q 才有辦法決：
> - 後端回的是：`string[]` / `RoleEnum[]` / `{action, resource}[]` / JWT claim / ???
> - Permission 粒度：功能層級（`supplier.edit`） / 資源層級（`supplier:123:edit`） / 條件式（只能看自己單位）
> - 資料來源：login response / `/me` / JWT payload / 每次請求帶 session

## Questions to Resolve

- [ ] **Q1 API shape**：`AuthorityCheck` 接受 `authority: string[]`（list of required）還是 `authority: Permission`（單一 enum）？多個權限是 AND 還是 OR？
- [ ] **Q2 Match algorithm**：string equality / glob (`supplier.*`) / regex / 完整 RBAC policy 物件？
- [ ] **Q3 Hook 數量**：
  - 單一 `useAuthority(required): boolean`
  - 或拆成 `useCanView(resource)` / `useCanAct(resource, action)`
- [ ] **Q4 Action-level UX**：無權限時 button 該 hide 還是 disabled + tooltip？（跨 domain 一致性 vs 頁面需求）
- [ ] **Q5 ABAC 預留**：未來要「只能看自己單位的 supplier」→ 現在的 API 能不能擴充？要不要預留 `useAuthorityContext(entity)` hook 位置？
- [ ] **Q6 Server-side echo**：後端 API 也會在 403 直接擋 → frontend check 失敗跟 server check 失敗要不要走同一個 UX path（通常是 `/403`）？

## Options

### Option A：ems-board 風格（string list + string equality）
```tsx
<AuthorityCheck authority={['supplier.edit']}>
  <Button>Edit</Button>
</AuthorityCheck>
```
- ✅ 最輕量、type 容易、新人易懂
- ❌ 沒有 ABAC 空間、glob matching 要自己加
- ❌ permission string 命名約定變成隱性 contract

### Option B：Discriminated union
```tsx
<AuthorityCheck authority={{ action: 'edit', resource: 'supplier' }}>
```
- ✅ Type-safe、擴充性好
- ❌ 實作 match logic 複雜度上升
- ❌ 要定 `Action` + `Resource` 的型別泉源

### Option C：Policy function（最靈活）
```tsx
<AuthorityCheck can={(u) => u.permissions.has('supplier.edit') && u.departmentId === supplier.departmentId}>
```
- ✅ ABAC 原生支援
- ❌ 每次呼叫都寫 lambda、難以 index / audit
- ❌ 測試覆蓋要一個一個 policy 寫

### Option D：Hybrid — 簡單 string API + escape hatch
```tsx
<AuthorityCheck authority={['supplier.edit']} predicate={extraCheck}>
```
- ✅ 90% case 簡單、10% 有 escape
- ❌ 兩條路徑並存，團隊容易分裂用法

## Decision

> Q1:
> Q2:
> Q3:
> Q4:
> Q5:
> Q6:

建議組合（視 Gate C 結果調整）：
- 若後端回 `string[]` → **Option A** + 預留 `AuthorityCheck` 的 `predicate?` prop 作為 ABAC 升級路徑
- 若後端已有 policy 概念 → **Option B**

## Consequences

### Positive
-

### Negative / Trade-offs
-

### Follow-up tasks
- [ ] 實作 `useAuthority(required): boolean`
- [ ] 實作 `<AuthorityCheck>` component + `fallback` prop
- [ ] Action-level hide vs disable 的慣例寫進 `docs/patterns/permission-guard.md`
- [ ] Vitest 覆蓋 match algorithm 的每個分支
- [ ] E2E：無權限使用者看不到 edit button + 直接 URL 跳轉被擋

## Revisit triggers

- 後端加入 RBAC/ABAC 框架（Spring Security ACL、Casbin 等）
- 產品加入「部門隔離」「自己單位 only」這類 data-scope 需求
- 新增跨租戶（multi-tenant）需求
