const MULTIPLIERS = {
  "bus-round": 5.3 * 2,       // 10.60
  "bus-train-round": 9.38 * 2, // 18.76
  "train-oneway": 5.4,         // 5.40
};

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcInputTotal() {
  let total = 0;

  for (const [id, multiplier] of Object.entries(MULTIPLIERS)) {
    const inputValue = document.getElementById(id).value;
    const quantity = parseInt(inputValue) || 0;
    total += quantity * multiplier;
  }

  return total;
}

function calculateTotal() {
  document.getElementById("total-result").textContent =
    formatBRL(calcInputTotal());
  updateGrandTotal();
}

// Inputs + mês exibido no calendário (calcCalendarTotal vem de calendar.js)
function updateGrandTotal() {
  document.getElementById("grand-total-result").textContent =
    formatBRL(calcInputTotal() + calcCalendarTotal());
}

Object.keys(MULTIPLIERS).forEach((id) => {
  document.getElementById(id).addEventListener("input", calculateTotal);
});

// O navegador pode restaurar os inputs ao recarregar/voltar sem disparar "input"
window.addEventListener("pageshow", calculateTotal);
