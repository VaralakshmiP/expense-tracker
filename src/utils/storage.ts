import { Expense } from "../models/expense";

// Retrieve expenses from Local Storage
export const getExpensesFromStorage = (): Expense[] => {
  const storedExpenses = localStorage.getItem("expenses");
  return storedExpenses ? JSON.parse(storedExpenses) : [];
};

// Save expenses to Local Storage
export const saveExpensesToStorage = (expenses: Expense[]): void => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
};