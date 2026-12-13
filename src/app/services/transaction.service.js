(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const mockTransactions = [
        { transactionId: 'T001', cardId: 'CC001', merchantName: 'Starbucks', amount: 450, currency: 'INR', transactionDate: new Date('2024-01-15'), category: 'Food & Dining', status: 'Completed', description: 'Coffee and snacks' },
        { transactionId: 'T002', cardId: 'CC001', merchantName: 'Shell Petrol', amount: 2500, currency: 'INR', transactionDate: new Date('2024-01-14'), category: 'Fuel', status: 'Completed', description: 'Fuel refill' },
        { transactionId: 'T003', cardId: 'CC001', merchantName: 'Amazon', amount: 3500, currency: 'INR', transactionDate: new Date('2024-01-13'), category: 'Shopping', status: 'Completed', description: 'Electronics purchase' },
        { transactionId: 'T004', cardId: 'CC001', merchantName: 'Uber', amount: 350, currency: 'INR', transactionDate: new Date('2024-01-12'), category: 'Travel', status: 'Completed', description: 'Cab ride' },
        { transactionId: 'T005', cardId: 'CC001', merchantName: 'Netflix', amount: 649, currency: 'INR', transactionDate: new Date('2024-01-11'), category: 'Entertainment', status: 'Completed', description: 'Monthly subscription' },
        { transactionId: 'T006', cardId: 'CC002', merchantName: 'Dominos', amount: 850, currency: 'INR', transactionDate: new Date('2024-01-15'), category: 'Food & Dining', status: 'Completed', description: 'Pizza delivery' },
        { transactionId: 'T007', cardId: 'CC002', merchantName: 'HP Petrol', amount: 1800, currency: 'INR', transactionDate: new Date('2024-01-14'), category: 'Fuel', status: 'Completed', description: 'Fuel refill' },
        { transactionId: 'T008', cardId: 'CC002', merchantName: 'Flipkart', amount: 2200, currency: 'INR', transactionDate: new Date('2024-01-13'), category: 'Shopping', status: 'Completed', description: 'Clothing purchase' },
        { transactionId: 'T009', cardId: 'CC003', merchantName: 'Apollo Pharmacy', amount: 1200, currency: 'INR', transactionDate: new Date('2024-01-15'), category: 'Healthcare', status: 'Completed', description: 'Medicine purchase' },
        { transactionId: 'T010', cardId: 'CC003', merchantName: 'Electricity Board', amount: 3500, currency: 'INR', transactionDate: new Date('2024-01-10'), category: 'Utilities', status: 'Completed', description: 'Electricity bill' },
        { transactionId: 'T011', cardId: 'CC001', merchantName: 'McDonald\'s', amount: 550, currency: 'INR', transactionDate: new Date('2023-12-28'), category: 'Food & Dining', status: 'Completed', description: 'Fast food' },
        { transactionId: 'T012', cardId: 'CC001', merchantName: 'Indian Oil', amount: 2300, currency: 'INR', transactionDate: new Date('2023-12-25'), category: 'Fuel', status: 'Completed', description: 'Fuel refill' },
        { transactionId: 'T013', cardId: 'CC002', merchantName: 'Myntra', amount: 4500, currency: 'INR', transactionDate: new Date('2023-12-20'), category: 'Shopping', status: 'Completed', description: 'Fashion shopping' },
        { transactionId: 'T014', cardId: 'CC003', merchantName: 'Air India', amount: 8500, currency: 'INR', transactionDate: new Date('2023-12-15'), category: 'Travel', status: 'Completed', description: 'Flight booking' },
        { transactionId: 'T015', cardId: 'CC001', merchantName: 'PVR Cinemas', amount: 800, currency: 'INR', transactionDate: new Date('2023-11-28'), category: 'Entertainment', status: 'Completed', description: 'Movie tickets' },
        { transactionId: 'T016', cardId: 'CC002', merchantName: 'Coursera', amount: 3999, currency: 'INR', transactionDate: new Date('2023-11-20'), category: 'Education', status: 'Completed', description: 'Online course' },
        { transactionId: 'T017', cardId: 'CC003', merchantName: 'Water Bill', amount: 850, currency: 'INR', transactionDate: new Date('2023-11-15'), category: 'Utilities', status: 'Completed', description: 'Water bill payment' },
        { transactionId: 'T018', cardId: 'CC001', merchantName: 'Misc Store', amount: 1200, currency: 'INR', transactionDate: new Date('2023-11-10'), category: 'Miscellaneous', status: 'Completed', description: 'General purchase' }
      ];

      this.getTransactionsByCard = function(cardId) {
        const filtered = mockTransactions.filter(t => t.cardId === cardId);
        return $q.resolve(filtered);
      };

      this.getAllTransactions = function() {
        return $q.resolve(mockTransactions);
      };

      this.getTransactionById = function(transactionId) {
        const transaction = mockTransactions.find(t => t.transactionId === transactionId);
        return transaction ? $q.resolve(transaction) : $q.reject('Transaction not found');
      };
    }]);
})();