(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('MockDataService', MockDataService);
  function MockDataService() {
    var vm = this;
    vm.getCreditCards = function() {
      return [
        {
          cardId: 'card-001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          bankName: 'Chase Bank',
          cardType: 'Visa',
          creditLimit: 10000,
          availableCredit: 7500,
          outstandingAmount: 2500,
          monthlySpend: 1200,
          lastUpdated: new Date('2024-01-15')
        },
        {
          cardId: 'card-002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          bankName: 'Bank of America',
          cardType: 'MasterCard',
          creditLimit: 15000,
          availableCredit: 12000,
          outstandingAmount: 3000,
          monthlySpend: 1800,
          lastUpdated: new Date('2024-01-15')
        },
        {
          cardId: 'card-003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          bankName: 'Citibank',
          cardType: 'Amex',
          creditLimit: 20000,
          availableCredit: 18000,
          outstandingAmount: 2000,
          monthlySpend: 950,
          lastUpdated: new Date('2024-01-15')
        }
      ];
    };
    vm.getTransactions = function() {
      return [
        {transactionId: 'txn-001', cardId: 'card-001', amount: 85.50, merchantName: 'Starbucks', category: 'Food & Dining', transactionDate: new Date('2024-01-10'), transactionTime: '08:30', description: 'Coffee and breakfast', status: 'Posted'},
        {transactionId: 'txn-002', cardId: 'card-001', amount: 120.00, merchantName: 'Shell Gas Station', category: 'Fuel', transactionDate: new Date('2024-01-11'), transactionTime: '17:45', description: 'Fuel', status: 'Posted'},
        {transactionId: 'txn-003', cardId: 'card-001', amount: 250.00, merchantName: 'Amazon', category: 'Shopping', transactionDate: new Date('2024-01-12'), transactionTime: '14:20', description: 'Electronics', status: 'Posted'},
        {transactionId: 'txn-004', cardId: 'card-002', amount: 450.00, merchantName: 'Delta Airlines', category: 'Travel', transactionDate: new Date('2024-01-08'), transactionTime: '10:00', description: 'Flight ticket', status: 'Posted'},
        {transactionId: 'txn-005', cardId: 'card-002', amount: 75.00, merchantName: 'AMC Theaters', category: 'Entertainment', transactionDate: new Date('2024-01-09'), transactionTime: '19:30', description: 'Movie tickets', status: 'Posted'},
        {transactionId: 'txn-006', cardId: 'card-002', amount: 150.00, merchantName: 'Electric Company', category: 'Utilities', transactionDate: new Date('2024-01-05'), transactionTime: '00:00', description: 'Electric bill', status: 'Posted'},
        {transactionId: 'txn-007', cardId: 'card-003', amount: 200.00, merchantName: 'CVS Pharmacy', category: 'Healthcare', transactionDate: new Date('2024-01-07'), transactionTime: '11:15', description: 'Prescription', status: 'Posted'},
        {transactionId: 'txn-008', cardId: 'card-003', amount: 500.00, merchantName: 'University Bookstore', category: 'Education', transactionDate: new Date('2024-01-06'), transactionTime: '13:00', description: 'Textbooks', status: 'Posted'},
        {transactionId: 'txn-009', cardId: 'card-001', amount: 45.00, merchantName: 'Local Store', category: 'Miscellaneous', transactionDate: new Date('2024-01-13'), transactionTime: '16:00', description: 'Misc items', status: 'Posted'},
        {transactionId: 'txn-010', cardId: 'card-002', amount: 95.00, merchantName: 'Olive Garden', category: 'Food & Dining', transactionDate: new Date('2024-01-14'), transactionTime: '20:00', description: 'Dinner', status: 'Posted'}
      ];
    };
  }
})();