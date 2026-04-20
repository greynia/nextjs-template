# Dirty Data Reset Policy (Detail + Edit Forms)

> **Template** — 到新工作後複製到 `docs/decisions/dirty-data-policy.md` 填入。
> **When**：Week 3 / Day 18，實作 `src/features/supplier/hooks/use-supplier-detail.ts` 時。
> 這份決策會在 Week 4 升格為 `docs/patterns/form-reset.md`，作為所有 detail 頁的共用規則。

---

## Status

> Proposed / Accepted / Superseded — 填實際狀態 + 日期

## Context

TanStack Query 會在背景 refetch；同時 RHF 的 form 可能已被使用者編輯。**何時 reset form、何時不 reset、衝突怎麼辦**是三條彼此會打架的需求：

- 使用者正在編輯 → 不想被覆蓋（**資料保護**）
- 同事剛改過這張單 → 使用者不該踩到 stale data（**資料新鮮度**）
- 切換到另一張單 → 舊 form 一定要清（**資料正確性**）

參考：
- `docs/templates/react_scm_refactor_30_day_plan.md` §6.1 / §8.2（dirty-data 5 條規則草稿）
- `docs/templates/react_scm_refactor_playbook.md` §2.2 / §3.2

## Questions to Resolve

- [ ] **Q1 背景 refetch + isDirty**：`isDirty === true` 時背景 refetch 拿到新 server data → (a) 忽略新版本 (b) 跳衝突提示 modal (c) 強制覆蓋 form
- [ ] **Q2 切換 id**：從 detail A 跳到 detail B，RR v7 `useParams().id` 變了 → 舊 form 要立刻 clear 還是等 B 的 data 到了才 reset？（空白期 UX）
- [ ] **Q3 Optimistic update**：playbook §3.2 建議 SCM 預設關 optimistic；要不要為 create / delete 之類「不涉及 dirty form」的 mutation 破例？
- [ ] **Q4 離頁保護**：使用者 dirty 狀態下點別的 nav 連結 → (a) browser confirm (b) 自訂 modal (c) 只 toast (d) 不管
- [ ] **Q5 Validation error + backend error**：Zod 過了但 BE 回 422 → field-level 用 `setError`；BE 回 400 但訊息不指向特定欄位 → 怎麼放？
- [ ] **Q6 Versioning**：BE 有沒有 `version` / `updatedAt` 欄位支援樂觀鎖？沒有的話 Q1 的衝突提示只能靠 hash 比對

## Options for Q1（核心題）

### Option A：永遠忽略背景 refetch（保守）
- ✅ UX 最穩、使用者控制權最大
- ❌ 真的有衝突時無法察覺，直到 save 被 BE 打回來

### Option B：跳 modal「偵測到他人修改，要重載嗎？」（多數企業軟體）
- ✅ 明確、可審計
- ❌ 要設計 modal UI、多一次 user action
- ❌ 需要 BE 提供 `updatedAt` 或 `version` 支援

### Option C：強制覆蓋（給 read-mostly 場景）
- ✅ 實作最簡
- ❌ SCM edit 場景不能用，會吃掉使用者輸入

### Option D：分欄位判斷（只 reset 未被使用者動過的欄位）
- ✅ 最聰明
- ❌ RHF 的 `getFieldState(name).isDirty` 要一個個查、容易出 bug
- ❌ 使用者認知負擔高（半覆蓋的 form 很難懂）

## Rules（填好後升格為 pattern doc）

> 一旦 Q1–Q6 有答案，把決策改寫成 5 條陳述句。草稿範例：

1. **Load once**：`data && !isDirty` 且 `lastLoadedId !== currentId` 時才 `reset(serverData)`
2. **ID switch**：`useParams().id` 變動 → 立刻 `reset(undefined)` + 顯示 loading，新 data 到了再 `reset(serverData)`
3. **Conflict**：（依 Q1 決策填）
4. **Leave guard**：（依 Q4 決策填）
5. **Error mapping**：422 field errors → `setError(field, {message})`；400 non-field → toast + `form.setError('root')`

## Decision

> 逐題回答：
> - Q1:
> - Q2:
> - Q3:
> - Q4:
> - Q5:
> - Q6:

## Consequences

### Positive
-

### Negative / Trade-offs
-

### Follow-up tasks
- [ ] 實作 `useDetailFormSync(data, form)` util hook
- [ ] 寫 integration test：mount detail → edit 某欄位 → refetch 觸發 → 斷言 form 行為
- [ ] Week 4 改寫成 `docs/patterns/form-reset.md`
- [ ] 寫進「新增 SCM module」checklist

## Revisit triggers

- BE 開始支援樂觀鎖（`version` / `If-Match`）
- 使用者抱怨「存檔時才發現同事改過」
- 新模組有 multi-tab 同時編輯需求
