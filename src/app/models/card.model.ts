export interface CreditCard {
  id: number;
  name: string;
  type: string;
  lastFourDigits: string;
  creditLimit: number;
  availableCredit: number;
  outstandingAmount: number;
  gradient: string;
}