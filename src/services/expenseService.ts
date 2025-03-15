import { Expense } from "../models/expense";

const API_URL = "http://localhost:3001/expenses";

// Fetch expenses from JSON-Server
export const fetchExpenses = async (): Promise<Expense[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }
  return response.json();
};

// Add a new expense
export const addExpense = async (expense: Expense): Promise<Expense> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expense),
  });
  if (!response.ok) {
    throw new Error("Failed to add expense");
  }
  return response.json();
};
