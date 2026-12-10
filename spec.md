
## Overview
A lightweight, offline-capable browser ledger for a local shopkeeper to manage customer credit (*udhaar*), track payments (*wasooli*), and enforce credit limits without requiring an internet connection or backend server.

## Core Features
1. **Add Customer:** Register a new customer with a name, unique phone number, and positive whole-rupee credit limit.
2. **Record Udhaar (Credit):** Add a credit entry to an existing customer, increasing their outstanding balance up to their credit limit.
3. **Record Payment:** Log a payment received from an existing customer, reducing their outstanding balance.
4. **Customer Ledger & Summary View:** Display all customers with their phone number, credit limit, current balance, remaining available credit, and transaction history.

## Business Rules (R1–R7)
* **R1 (Customer Registration):**
  * Name must be a non-empty trimmed string.
  * Phone number must be non-empty and strictly unique across all customers (reject duplicates).
  * Credit limit must be a positive integer (`Number.isInteger(limit) && limit > 0`).
* **R2 (Transaction Amounts):**
  * Both *udhaar* and *payment* amounts must be positive whole rupees (`Number.isInteger(amount) && amount > 0`). Reject zero, negative numbers, decimals, NaN, or non-numeric strings.
* **R3 (Balance Calculation):**
  * Each customer maintains an independent balance:
    `Balance = Total Udhaar - Total Payments`
  * Initial balance upon creation is `0`.
* **R4 (Credit Limit Enforcement):**
  * A new *udhaar* entry is allowed if and only if:
    `currentBalance + udhaarAmount <= creditLimit`
  * Entries equal to the exact remaining limit are allowed; anything exceeding the limit must be rejected.
* **R5 (Payment Cap Enforcement):**
  * A payment is allowed if and only if:
    `paymentAmount <= currentBalance`
  * Overpayments (paying more than owed, or paying when balance is `0`) must be rejected.
* **R6 (Atomic Rejection & Error Feedback):**
  * If any validation fails (R1–R5), state and `localStorage` must remain completely unchanged.
  * The UI must display a clear, specific error message explaining why the action was rejected.
* **R7 (Data Persistence):**
  * All customer records and transactions must persist in `localStorage` so refreshing or reopening the browser restores the exact state.

## Acceptance Criteria (T1–T8 Mapping)
* **T1:** Adding a valid customer stores them with `balance = 0` and persists to `localStorage`.
* **T2:** Adding a customer with a duplicate phone number or invalid/zero/decimal limit is rejected without state change.
* **T3:** Recording valid *udhaar* within the credit limit increases the customer's balance accurately.
* **T4:** Recording *udhaar* that pushes `balance > creditLimit` is rejected without changing balance.
* **T5:** Recording a valid payment `<= balance` reduces the balance accurately.
* **T6:** Recording a payment `> balance` (or zero/negative) is rejected without changing balance.
* **T7:** Multiple customers maintain isolated balances and transaction histories.
* **T8:** Reloading state from `localStorage` restores all customers, limits, balances, and transactions accurately.