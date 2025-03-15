import { renderExpenseTable } from "./components/expenseTable";
import { renderSummaryByCategory } from "./components/summaryByCategory";
import { Expense, SummaryByCategory } from "./models/expense";
import { fetchExpenses, addExpense } from "./services/expenseService";
import { saveExpensesToStorage, getExpensesFromStorage } from "./utils/storage";

let expenses: Expense[] = [];

// Fetch and render the expenses table and summary
const addEventListeners = async () => {
  // Fetch expenses from server or localStorage
  expenses = await fetchExpenses().catch(() => getExpensesFromStorage());
  saveExpensesToStorage(expenses)

  // Render the table and summary
  displayExpenseTable();
  displayTheSummaryByCategory();

  // Event listener for adding a new expense
  const addExpenseBtn = document.getElementById("addExpense");
  addExpenseBtn?.addEventListener("click", async (event: Event) => {
    event.preventDefault();
    const amount = Number((document.getElementById("amount") as HTMLInputElement)?.value);
    const category = (document.getElementById("category")  as HTMLInputElement)?.value as string;
    const date = (document.getElementById("date")  as HTMLInputElement)?.value as string;
    const description = (document.getElementById("description") as HTMLInputElement)?.value as string;
    if (!amount || !category || !date) {
      alert("Please fill out all fields");
      return;
    }
    const newExpense: Expense = {
      id: Date.now(),
      amount: amount,
      category: category,
      date: date,
      description: description,
    };

    try {
      const addedExpense = await addExpense(newExpense);
      expenses.push(addedExpense);
      saveExpensesToStorage(expenses);  // Sync with LocalStorage
      displayExpenseTable();
      displayTheSummaryByCategory();
      (document.getElementById("amount") as HTMLInputElement).value = '';
      (document.getElementById("category")  as HTMLInputElement).value = '';
      (document.getElementById("date")  as HTMLInputElement).value = '';
      (document.getElementById("description")  as HTMLInputElement).value = ''
    } catch (error) {
      alert("Error adding expense");
    }
  });

  // Add event listeners for filtering
  const applyFiltersButton = document.querySelector("#applyFiltersButton");
  const clearFiltersButton = document.querySelector("#clearFiltersButton");

  const categoryFilter = document.querySelector("#categoryFilter");
  const dateFilter = document.querySelector("#dateFilter");

  // Apply filter
  applyFiltersButton?.addEventListener('click', () => {
    const categorySearch = (categoryFilter as HTMLInputElement).value;
    const dateSearch = (dateFilter as HTMLInputElement).value;
    const filteredExpenses = expenses.filter(expense => {
      const isCategoryMatch = categorySearch ? expense.category.toLowerCase().includes(categorySearch.toLowerCase()) : true;
      const isDateMatch = !dateSearch || expense.date === dateSearch;
      return isCategoryMatch && isDateMatch;
    });
    displayExpenseTable(filteredExpenses);
  });

// Clear filter
  clearFiltersButton?.addEventListener('click', () => {
    (dateFilter as HTMLInputElement).value = '';
    (categoryFilter as HTMLInputElement).value = '';
    displayExpenseTable(expenses);
  });

  // Add event listeners for sorting
  const sortSelect = document.querySelector("#sortSelect");
  sortSelect?.addEventListener('change', () => {
    const sortBy = (sortSelect as HTMLSelectElement).value;
    if (sortBy === 'default') {
      displayExpenseTable(expenses);
    } else {
      const sortedExpenses = [...expenses].sort((a, b) => {
        if (sortBy === "amount") {
          return a.amount - b.amount;
        } else if (sortBy === "date") {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        }
        return 0;
      });
      displayExpenseTable(sortedExpenses);
    }
  });
};

// Render the expense table
const displayExpenseTable = (expensesList = expenses) => {
  const expenseTableBody = document.getElementById("expenseTableBody");
  if (expenseTableBody) {
    expenseTableBody.innerHTML = renderExpenseTable(expensesList);
  }
};

// Render the summary by category
const displayTheSummaryByCategory = (expensesList = expenses) => {
  const categorySummary = document.getElementById("categorySummary");
  if (categorySummary) {
    const summary = calculateSummaryByCategory(expensesList);
    categorySummary.innerHTML = summary;
  }
}

const calculateSummaryByCategory = (expensesList: Expense[]): string => {
  const summary: SummaryByCategory = {};
  expensesList.forEach((expense: Expense) => {
    if (!summary[expense.category]) {
      summary[expense.category] = 0;
    }
    summary[expense.category] += expense.amount;
  });
  return renderSummaryByCategory(summary);
}

// add event listeners
addEventListeners();

