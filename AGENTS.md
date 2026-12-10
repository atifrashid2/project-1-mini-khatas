# AGENTS.md: rules for AI in this project

## How we work
- Read spec.md, plan.md and tasks.md before any work.
- Do not write app code until these three files are filled in.
- Do one task at a time. Stop after each task so I can check it.
- If a rule is missing or unclear, ask me. Do not guess.
- When a rule changes, update spec.md, plan.md and tasks.md before the code.

## Tech rules
- Use only HTML, CSS and JavaScript. Do not install anything. No build step.
- index.html: the page. Create ui.js for the buttons and for saving data with localStorage.
- logic.js: the rules only. It must not touch the page or localStorage.
- Load the files with normal script tags, not type="module".
- Do not change test-tool.js, tests.html or the given tests T1 to T8 in tests.js.

## Function names in logic.js (the tests use these names)
- `createKhata(savedData)` returns an object with the functions below. `savedData` is optional.
- `addCustomer({ name, phone, limit })`
- `addUdhaar(phone, amount, date)` (date looks like "2026-12-09")
- `addPayment(phone, amount, date)`
- `getBalance(phone)` returns a number
- `getData()` returns the data to save
- The three "add" functions return `{ ok: true }` or `{ ok: false, error: "clear message" }`

## My rules (add 3 to 5 of your own)
# Project Rules & Constraints (AGENTS.md)

1. **No External Libraries or Frameworks:** Build the entire application using only vanilla HTML, CSS, and JavaScript. Do not import React, Vue, Tailwind, Bootstrap, jQuery, or any external CDN packages.
2. **Do Not Modify Protected Files:** Never edit `client-brief.md` or delete/rename existing test assertions in `tests.js` unless explicitly instructed.
3. **Spec-First Workflow:** Do not write or modify application code (`index.html`, `logic.js`, `ui.js`) until `spec.md`, `plan.md`, and `tasks.md` are approved.
4. **Atomic State & Strict Validation:** Never mutate state or `localStorage` if any validation rule (R1–R7) fails. Always return clear, human-readable error messages.
5. **Preserve Existing Function Signatures:** Keep all exported/global function names and signatures in `logic.js` strictly compatible with `tests.html` and `tests.js`.