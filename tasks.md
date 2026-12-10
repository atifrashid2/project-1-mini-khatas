### 4. `tasks.md`

```markdown
# Implementation Tasks: Mini Khata

## Phase 1: Logic & Storage (`logic.js`)
- [ ] **Task 1.1:Inspect `tests.js` Signatures**
  * Check exact function names, parameters, and return formats expected by `tests.js`.
  * *Verification:* Confirm no mismatch between `logic.js` exports/globals and `tests.js` calls.
- [ ] **Task 1.2: Implement State & `localStorage` Helpers**
  * Implement `loadState()`, `saveState()`, and state reset helper (if needed by tests).
  * *Verification:* T8 passes when tested in `tests.html`.
- [ ] **Task 1.3: Implement `addCustomer` with R1 & R6 Validation**
  * Validate non-empty name, unique phone number, and positive integer credit limit.
  * *Verification:* T1 and T2 pass in `tests.html`.
- [ ] **Task 1.4: Implement `addUdhaar` with R2, R3, R4 & R6 Validation**
  * Validate positive whole rupee amount and ensure `balance + amount <= limit`.
  * *Verification:* T3 and T4 pass in `tests.html`.
- [ ] **Task 1.5: Implement `addPayment` with R2, R3, R5 & R6 Validation**
  * Validate positive whole rupee amount and ensure `amount <= balance`.
  * *Verification:* T5, T6, and T7 pass in `tests.html`.

## Phase 2: User Interface (`index.html` & `ui.js`)
- [ ] **Task 2.1: Build Clean Layout in `index.html`**
  * Create forms for Add Customer and Record Transaction, an error alert box, and a customer ledger table/list. Link `logic.js` before `ui.js`.
  * *Verification:* Page opens in browser with no console errors.
- [ ] **Task 2.2: Connect Forms & Error Display in `ui.js`**
  * Bind form submissions to `logic.js` functions, display `{ ok: false, error }` messages clearly on screen, and re-render the customer dropdown and ledger on success.
  * *Verification:* Manual test in browser with dummy data confirms rules R1–R7 work visually and survive page refresh.

## Phase 3: Final Verification & Git Commits
- [ ] **Task 3.1: Full Test Suite & Manual Audit**
  * Open `tests.html` and verify all tests T1–T8 are green (PASS).
  * Clear dummy test data or test edge cases (exact limit udhaar, full balance payment, duplicate phone) in `index.html`.
  * *Verification:* All T1–T8 green and clean `git status` after final commit.