// Mini Khata - business logic. No DOM, no localStorage.

function createKhata(savedData) {
  const state = normalizeState(savedData);

  function findCustomer(phone) {
    const key = typeof phone === "string" ? phone.trim() : phone;
    return state.customers.find((c) => c.phone === key);
  }

  function getData() {
    return JSON.parse(JSON.stringify(state));
  }

  function addCustomer({ name, phone, limit } = {}) {
    if (typeof name !== "string" || name.trim() === "") {
      return { ok: false, error: "Name is required." };
    }
    if (typeof phone !== "string" || phone.trim() === "") {
      return { ok: false, error: "Phone number is required." };
    }
    if (findCustomer(phone)) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }
    if (!Number.isInteger(limit) || limit <= 0) {
      return { ok: false, error: "Credit limit must be a whole number of rupees above 0." };
    }
    state.customers.push({
      id: nextId("cust_", state.customers),
      name: name.trim(),
      phone: phone.trim(),
      limit: limit,
      balance: 0,
      transactions: []
    });
    return { ok: true };
  }

  function addUdhaar(phone, amount, date) {
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Udhaar amount must be a whole number of rupees above 0." };
    }
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "No customer found with this phone number." };
    }
    if (typeof date !== "string" || date.trim() === "") {
      return { ok: false, error: "Date is required." };
    }
    if (customer.balance + amount > customer.limit) {
      return {
        ok: false,
        error:
          "Udhaar of Rs " + amount + " would exceed the credit limit of Rs " + customer.limit + "."
      };
    }
    customer.balance += amount;
    customer.transactions.push({
      id: nextId("tx_", customer.transactions),
      type: "udhaar",
      amount: amount,
      date: date.trim()
    });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Payment amount must be a whole number of rupees above 0." };
    }
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "No customer found with this phone number." };
    }
    if (typeof date !== "string" || date.trim() === "") {
      return { ok: false, error: "Date is required." };
    }
    if (amount > customer.balance) {
      return {
        ok: false,
        error:
          "Payment of Rs " + amount + " is more than the balance of Rs " + customer.balance + "."
      };
    }
    customer.balance -= amount;
    customer.transactions.push({
      id: nextId("tx_", customer.transactions),
      type: "payment",
      amount: amount,
      date: date.trim()
    });
    return { ok: true };
  }

  function getBalance(phone) {
    const customer = findCustomer(phone);
    return customer ? customer.balance : 0;
  }

  return { addCustomer, addUdhaar, addPayment, getBalance, getData };
}

function normalizeState(savedData) {
  if (!savedData || typeof savedData !== "object" || !Array.isArray(savedData.customers)) {
    return { customers: [] };
  }
  return {
    customers: savedData.customers.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      limit: c.limit,
      balance: c.balance,
      transactions: Array.isArray(c.transactions) ? JSON.parse(JSON.stringify(c.transactions)) : []
    }))
  };
}

function nextId(prefix, list) {
  let max = 0;
  for (const item of list) {
    const n = Number(String(item.id).replace(prefix, ""));
    if (Number.isInteger(n) && n > max) max = n;
  }
  return prefix + (max + 1);
}
