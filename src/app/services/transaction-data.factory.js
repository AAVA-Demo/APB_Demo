(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var apiBase = '/api/transactions';
      var mockTransactions = [
        { id: 'T001', cardId: 'CC001', amount: 1200, category: 'Food & Dining', date: new Date('2024-01-15'), merchant: 'Restaurant ABC', description: 'Dinner' },
        { id: 'T002', cardId: 'CC001', amount: 3500, category: 'Shopping', date: new Date('2024-01-18'), merchant: 'Mall XYZ', description: 'Clothing' },
        { id: 'T003', cardId: 'CC001', amount: 800, category: 'Fuel', date: new Date('2024-01-20'), merchant: 'Petrol Pump', description: 'Fuel' },
        { id: 'T004', cardId: 'CC002', amount: 15000, category: 'Travel', date: new Date('2024-01-10'), merchant: 'Airlines', description: 'Flight tickets' },
        { id: 'T005', cardId: 'CC002', amount: 2500, category: 'Entertainment', date: new Date('2024-01-22'), merchant: 'Cinema', description: 'Movie tickets' },
        { id: 'T006', cardId: 'CC002', amount: 5000, category: 'Shopping', date: new Date('2024-01-25'), merchant: 'Electronics Store', description: 'Gadgets' },
        { id: 'T007', cardId: 'CC003', amount: 1800, category: 'Utilities', date: new Date('2024-01-12'), merchant: 'Electric Company', description: 'Electricity bill' },
        { id: 'T008', cardId: 'CC003', amount: 4500, category: 'Healthcare', date: new Date('2024-01-28'), merchant: 'Hospital', description: 'Medical checkup' },
        { id: 'T009', cardId: 'CC001', amount: 2200, category: 'Food & Dining', date: new Date('2024-01-30'), merchant: 'Cafe', description: 'Lunch' },
        { id: 'T010', cardId: 'CC002', amount: 6000, category: 'Education', date: new Date('2024-01-05'), merchant: 'Online Course', description: 'Course fee' },
        { id: 'T011', cardId: 'CC003', amount: 1500, category: 'Miscellaneous', date: new Date('2024-01-08'), merchant: 'Misc Store', description: 'Various items' },
        { id: 'T012', cardId: 'CC001', amount: 900, category: 'Fuel', date: new Date('2023-12-20'), merchant: 'Petrol Pump', description: 'Fuel' },
        { id: 'T013', cardId: 'CC002', amount: 3200, category: 'Shopping', date: new Date('2023-12-15'), merchant: 'Mall', description: 'Shopping' },
        { id: 'T014', cardId: 'CC003', amount: 2800, category: 'Food & Dining', date: new Date('2023-12-10'), merchant: 'Restaurant', description: 'Dinner' },
        { id: 'T015', cardId: 'CC001', amount: 1100, category: 'Entertainment', date: new Date('2023-11-25'), merchant: 'Theater', description: 'Concert' },
        { id: 'T016', cardId: 'CC002', amount: 4200, category: 'Travel', date: new Date('2023-11-20'), merchant: 'Hotel', description: 'Hotel booking' },
        { id: 'T017', cardId: 'CC003', amount: 1600, category: 'Utilities', date: new Date('2023-11-15'), merchant: 'Water Company', description: 'Water bill' }
      ];
      return {
        fetchTransactions: function() {
          return $q.resolve(mockTransactions);
        },
        fetchMonthlyTransactions: function() {
          var currentMonth = new Date().getMonth();
          var currentYear = new Date().getFullYear();
          return this.fetchTransactions().then(function(transactions) {
            return transactions.filter(function(txn) {
              var txnDate = new Date(txn.date);
              return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
            });
          });
        },
        fetchCardTransactions: function(cardId) {
          return this.fetchTransactions().then(function(transactions) {
            return transactions.filter(function(txn) { return txn.cardId === cardId; });
          });
        }
      };
    }]);
})();