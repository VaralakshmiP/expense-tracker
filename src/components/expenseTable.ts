import { Expense } from "../models/expense";

const renderExpenseTable = (expenses: Expense[]): string => {
  return expenses
    .map(
      (expense) => `
    <tr>
      <td>${expense.amount}</td>
      <td>${expense.category}</td>
      <td>${expense.date}</td>
      <td>${expense.description}</td>
    </tr>`
    )
    .join("");
};

export { renderExpenseTable };
