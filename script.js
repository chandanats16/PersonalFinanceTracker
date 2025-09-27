let transactions = [];

const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const addBtn = document.getElementById('addBtn');
const tableBody = document.querySelector('#expenseTable tbody');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const savingsEl = document.getElementById('savings');
const ctx = document.getElementById('expenseChart').getContext('2d');

let chart;

// Add Expense
addBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!title || isNaN(amount) || amount <= 0) {
    alert('Enter valid details!');
    return;
  }

  transactions.push({ title, amount, category });
  titleInput.value = '';
  amountInput.value = '';
  renderTable();
  updateSummary();
  updateChart();
});

// Render Table
function renderTable() {
  tableBody.innerHTML = '';
  transactions.forEach((t, i) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${t.title}</td>
      <td>₹${t.amount}</td>
      <td>${t.category}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteTransaction(${i})">Delete</button></td>`;
    tableBody.appendChild(row);
  });
}

// Delete Transaction
function deleteTransaction(i) {
  transactions.splice(i, 1);
  renderTable();
  updateSummary();
  updateChart();
}

// Update Summary
function updateSummary() {
  const totalExpense = transactions.reduce((a, c) => a + c.amount, 0);
  const income = 0;
  const savings = income - totalExpense;

  incomeEl.textContent = income;
  expenseEl.textContent = totalExpense;
  savingsEl.textContent = savings;
}

// Update Chart
function updateChart() {
  const categories = [...new Set(transactions.map(t => t.category))];
  const amounts = categories.map(cat => transactions.filter(t => t.category === cat).reduce((a, c) => a + c.amount, 0));

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: categories,
      datasets: [{ 
        data: amounts, 
        backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#FFA500','#8A2BE2'] 
      }]
    },
    options: { 
      responsive: true,
      maintainAspectRatio: false, // ensures the chart respects container height
      plugins: {
        legend: { position: 'bottom' } // places legend below chart
      }
    }
  });
}
