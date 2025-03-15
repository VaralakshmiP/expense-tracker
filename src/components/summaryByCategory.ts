import { SummaryByCategory } from "../models/expense";

export const renderSummaryByCategory = (summaryByCategory: SummaryByCategory) => {
  let summaryHTML = "<h3>Summary by Category</h3><ul>";
  for (const [category, totalAmount] of Object.entries(summaryByCategory) as [string, number][]) {
    summaryHTML += `<li>${category}: ${totalAmount.toFixed(2)}</li>`;
  }
  return summaryHTML;
}