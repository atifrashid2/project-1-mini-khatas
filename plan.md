# Implementation Plan: Mini Khata

## Architecture & File Structure
Keep business logic completely decoupled from DOM manipulation so `tests.html` can test `logic.js` directly without needing UI elements:

* **`index.html`**: Semantic HTML structure containing three main sections:
  1. Add Customer Form (Name, Phone, Credit Limit)
  2. Record Transaction Form (Customer Selector, Type: Udhaar/Payment, Amount, Note)
  3. Error/Status Banner + Customer Summary Cards & Transaction History Table
* **`logic.js`**: Pure state management, R1–R7 validation rules, balance calculations, and `localStorage` persistence. Zero DOM dependencies.
* **`ui.js`**: Event listeners for forms, DOM rendering for customer lists/balances, and displaying error/success messages returned by `logic.js`.
* **`tests.html` & `tests.js`**: Automated test runner verifying T1–T8 against `logic.js`.

## Data Model (`localStorage` Key: `mini_khata_data`)
```json
{
  "customers": [
    {
      "id": "cust_1",
      "name": "Bilal Ahmed",
      "phone": "03001234567",
      "limit": 5000,
      "balance": 1500,
      "transactions": [
        {
          "id": "tx_1",
          "type": "udhaar",
          "amount": 2000,
          "note": "Rashan",
          "timestamp": "2026-12-10T10:00:00.000Z"
        },
        {
          "id": "tx_2",
          "type": "payment",
          "amount": 500,
          "note": "Cash",
          "timestamp": "2026-12-10T11:00:00.000Z"
        }
      ]
    }
  ]
}