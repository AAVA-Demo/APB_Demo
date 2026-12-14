export interface MonthlyTrend {
  month: string;
  amount: number;
  outstandingBalance?: number;
}

export interface CategorySpend {
  category: string;
  amount: number;
  percentage: number;
  transactionCount: number;
}

export interface CardSpend {
  cardName: string;
  amount: number;
  color: string;
}