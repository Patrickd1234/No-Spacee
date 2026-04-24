const form = document.getElementById("transaction-form")
const descriptionInput = document.getElementById("description")
const amountInput = document.getElementById("amount")
const transactionslist = document.getElementById("transactions-list")

const balance = document.getElementById("balance")
const income = document.getElementById("income")
const expense = document.getElementById("expenses")

// array to store transactions //

let transactions = []

// handlinmg form submit //
// e.preventDefault() to prevent the default form submission behavior, which would cause the page to reload. Instead, we want to handle the form submission with JavaScript and update the UI accordingly.//

form.addEventListener("submit", function (e) {
    e.preventDefault()

    const description = descriptionInput.value
    const amount = Number(amountInput.value)

    const transaction = {
        id: Date.now(),
        description,
        amount
    }

    transactions.push(transaction)

    updateUI()

    descriptionInput.value = ""
    amountInput.value = ""

});

// Update ui//

function updateUI(){
    transactionlist.innerHTML = ""

    let totalBalance = 0
    let totalIncome = 0
    let tottalExpense = 0

    transactions.forEach(transaction => {
        total += transaction.amount

        if (transaction.amount > 0) {
            totalIncome += transaction.amount
        }
        else {
            expenseTotal += transaction.amount
        }

        const li = document.createElement("li")
        li.innerHTML = '${transaction.description} - N${transaction.amount}' 
        
        transactionslist.appendChild(li)
    

    });

    balance.textContent = `Balance: N${total}`
    income.textContent = `Income: N${incomeTotal}`
    expense.textContent = `Expense: N${Math.abs(expenseTotal)}`
};