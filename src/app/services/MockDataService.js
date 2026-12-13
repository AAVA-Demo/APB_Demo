(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('MockDataService', [function() {
      var self = this;
      self.getCreditCards = function() {
        return [
          {
            cardId: 'CC001',
            cardNumber: '**** **** **** 1234',
            cardHolderName: 'John Doe',
            cardType: 'Visa',
            totalCreditLimit: 50000,
            currentBalance: 15000,
            monthlySpend: 8500,
            outstandingAmount: 15000,
            availableCredit: 35000,
            lastUpdated: new Date('2024-01-15')
          },
          {
            cardId: 'CC002',
            cardNumber: '**** **** **** 5678',
            cardHolderName: 'John Doe',
            cardType: 'Mastercard',
            totalCreditLimit: 30000,
            currentBalance: 8000,
            monthlySpend: 5200,
            outstandingAmount: 8000,
            availableCredit: 22000,
            lastUpdated: new Date('2024-01-15')
          },
          {
            cardId: 'CC003',
            cardNumber: '**** **** **** 9012',
            cardHolderName: 'John Doe',
            cardType: 'American Express',
            totalCreditLimit: 75000,
            currentBalance: 25000,
            monthlySpend: 12000,
            outstandingAmount: 25000,
            availableCredit: 50000,
            lastUpdated: new Date('2024-01-15')
          }
        ];
      };
      self.getTransactions = function() {
        return [
          {transactionId: 'T001', cardId: 'CC001', cardName: 'Visa *1234', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-10'), description: 'Dinner', status: 'Completed'},
          {transactionId: 'T002', cardId: 'CC001', cardName: 'Visa *1234', amount: 3500, category: 'Shopping', merchant: 'Mall XYZ', transactionDate: new Date('2024-01-12'), description: 'Clothing', status: 'Completed'},
          {transactionId: 'T003', cardId: 'CC002', cardName: 'Mastercard *5678', amount: 800, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2024-01-08'), description: 'Fuel', status: 'Completed'},
          {transactionId: 'T004', cardId: 'CC001', cardName: 'Visa *1234', amount: 2500, category: 'Travel', merchant: 'Airlines Inc', transactionDate: new Date('2024-01-05'), description: 'Flight Ticket', status: 'Completed'},
          {transactionId: 'T005', cardId: 'CC003', cardName: 'Amex *9012', amount: 5000, category: 'Entertainment', merchant: 'Concert Hall', transactionDate: new Date('2024-01-14'), description: 'Concert', status: 'Completed'},
          {transactionId: 'T006', cardId: 'CC002', cardName: 'Mastercard *5678', amount: 1500, category: 'Utilities', merchant: 'Electric Company', transactionDate: new Date('2024-01-03'), description: 'Electricity Bill', status: 'Completed'},
          {transactionId: 'T007', cardId: 'CC003', cardName: 'Amex *9012', amount: 3000, category: 'Healthcare', merchant: 'Hospital', transactionDate: new Date('2024-01-11'), description: 'Medical', status: 'Completed'},
          {transactionId: 'T008', cardId: 'CC001', cardName: 'Visa *1234', amount: 1300, category: 'Education', merchant: 'Online Course', transactionDate: new Date('2024-01-09'), description: 'Course Fee', status: 'Completed'},
          {transactionId: 'T009', cardId: 'CC002', cardName: 'Mastercard *5678', amount: 900, category: 'Miscellaneous', merchant: 'Various', transactionDate: new Date('2024-01-07'), description: 'Other', status: 'Completed'},
          {transactionId: 'T010', cardId: 'CC003', cardName: 'Amex *9012', amount: 4000, category: 'Shopping', merchant: 'Electronics Store', transactionDate: new Date('2024-01-13'), description: 'Laptop', status: 'Completed'},
          {transactionId: 'T011', cardId: 'CC001', cardName: 'Visa *1234', amount: 650, category: 'Food & Dining', merchant: 'Cafe', transactionDate: new Date('2023-12-28'), description: 'Coffee', status: 'Completed'},
          {transactionId: 'T012', cardId: 'CC002', cardName: 'Mastercard *5678', amount: 2200, category: 'Travel', merchant: 'Hotel', transactionDate: new Date('2023-12-25'), description: 'Hotel Stay', status: 'Completed'},
          {transactionId: 'T013', cardId: 'CC003', cardName: 'Amex *9012', amount: 1800, category: 'Entertainment', merchant: 'Movie Theater', transactionDate: new Date('2023-12-30'), description: 'Movies', status: 'Completed'},
          {transactionId: 'T014', cardId: 'CC001', cardName: 'Visa *1234', amount: 950, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2023-12-20'), description: 'Fuel', status: 'Completed'},
          {transactionId: 'T015', cardId: 'CC002', cardName: 'Mastercard *5678', amount: 1100, category: 'Healthcare', merchant: 'Pharmacy', transactionDate: new Date('2023-12-22'), description: 'Medicine', status: 'Completed'}
        ];
      };
    }]);
})();