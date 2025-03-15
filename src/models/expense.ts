export interface Expense {
    id: number;
    amount: number;
    category: string;
    date: string;
    description: string;
  }
  
  export interface SummaryByCategory {
    [key: string]: number;
  }