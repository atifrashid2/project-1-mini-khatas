// Mini Khata UI: forms, rendering, and localStorage persistence.

(function () {
  var STORAGE_KEY = "mini_khata_data";

  function loadSavedData() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  var khata = createKhata(loadSavedData());

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
    } catch (e) {
      showMessage("Could not save data to this browser.", false);
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function showMessage(text, ok) {
    var box = document.getElementById("message");
    box.textContent = text;
    box.className = "show " + (ok ? "success" : "error");
  }

  function clearMessage() {
    var box = document.getElementById("message");
    box.textContent = "";
    box.className = "";
  }

  function renderCustomerSelect(customers) {
    var select = document.getElementById("tx-customer");
    var previous = select.value;
    if (customers.length === 0) {
      select.innerHTML = '<option value="">No customers yet</option>';
      return;
    }
    select.innerHTML = customers
      .map(function (c) {
        return '<option value="' + esc(c.phone) + '">' + esc(c.name) + " (" + esc(c.phone) + ")</option>";
      })
      .join("");
    if (previous && customers.some(function (c) { return c.phone === previous; })) {
      select.value = previous;
    }
  }

  function renderTransactions(transactions) {
    if (transactions.length === 0) {
      return '<p class="empty">No transactions yet.</p>';
    }
    var rows = transactions
      .map(function (t) {
        var sign = t.type === "payment" ? "-" : "+";
        return (
          "<tr><td>" + esc(t.date) + "</td>" +
          '<td class="type-' + esc(t.type) + '">' + esc(t.type) + "</td>" +
          '<td class="num">' + sign + " Rs " + t.amount + "</td></tr>"
        );
      })
      .join("");
    return (
      "<table><thead><tr><th>Date</th><th>Type</th><th class='num'>Amount</th></tr></thead><tbody>" +
      rows +
      "</tbody></table>"
    );
  }

  function renderCustomerCard(c) {
    var available = c.limit - c.balance;
    return (
      '<div class="customer-card">' +
      "<h3>" + esc(c.name) + "</h3>" +
      '<div class="meta">Phone: ' + esc(c.phone) + " &middot; Limit: Rs " + c.limit +
      " &middot; Available: Rs " + available + "</div>" +
      '<div class="balance">Balance: Rs ' + c.balance + "</div>" +
      renderTransactions(c.transactions) +
      "</div>"
    );
  }

  function render() {
    var customers = khata.getData().customers;
    renderCustomerSelect(customers);
    var list = document.getElementById("customer-list");
    if (customers.length === 0) {
      list.innerHTML = '<p class="empty">No customers yet. Add one above.</p>';
      return;
    }
    list.innerHTML = customers.map(renderCustomerCard).join("");
  }

  document.getElementById("customer-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var result = khata.addCustomer({
      name: document.getElementById("customer-name").value,
      phone: document.getElementById("customer-phone").value,
      limit: Number(document.getElementById("customer-limit").value)
    });
    if (!result.ok) {
      showMessage(result.error, false);
      return;
    }
    saveState();
    e.target.reset();
    render();
    showMessage("Customer added.", true);
  });

  document.getElementById("transaction-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var phone = document.getElementById("tx-customer").value;
    var type = document.getElementById("tx-type").value;
    var amount = Number(document.getElementById("tx-amount").value);
    var date = document.getElementById("tx-date").value;
    var result =
      type === "payment" ? khata.addPayment(phone, amount, date) : khata.addUdhaar(phone, amount, date);
    if (!result.ok) {
      showMessage(result.error, false);
      return;
    }
    saveState();
    e.target.reset();
    setDefaultDate();
    render();
    showMessage(type === "payment" ? "Payment recorded." : "Udhaar recorded.", true);
  });

  function setDefaultDate() {
    document.getElementById("tx-date").value = new Date().toISOString().slice(0, 10);
  }

  setDefaultDate();
  render();
})();
