(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.getTransactions = function() {
        return $http.get('/api/transactions/aggregated', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return getMockTransactions();
        });
      };
      function getMockTransactions() {
        return $q.resolve([
          { transactionId: 'T001', cardId: 'C001', amount: 2500, category: 'Food & Dining', merchant: 'Restaurant', transactionDate: new Date('2024-01-10'), description: 'Dinner' },
          { transactionId: 'T002', cardId: 'C001', amount: 1500, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2024-01-12'), description: 'Fuel' },
          { transactionId: 'T003', cardId: 'C002', amount: 5000, category: 'Shopping', merchant: 'Mall', transactionDate: new Date('2024-01-15'), description: 'Clothing' },
          { transactionId: 'T004', cardId: 'C002', amount: 3000, category: 'Travel', merchant: 'Airline', transactionDate: new Date('2024-01-18'), description: 'Flight' },
          { transactionId: 'T005', cardId: 'C003', amount: 1200, category: 'Entertainment', merchant: 'Cinema', transactionDate: new Date('2024-01-20'), description: 'Movie' },
          { transactionId: 'T006', cardId: 'C003', amount: 800, category: 'Utilities', merchant: 'Electric Co', transactionDate: new Date('2024-01-22'), description: 'Bill' },
          { transactionId: 'T007', cardId: 'C001', amount: 2000, category: 'Healthcare', merchant: 'Hospital', transactionDate: new Date('2024-01-25'), description: 'Checkup' },
          { transactionId: 'T008', cardId: 'C002', amount: 4500, category: 'Education', merchant: 'University', transactionDate: new Date('2024-01-28'), description: 'Tuition' },
          { transactionId: 'T009', cardId: 'C003', amount: 600, category: 'Miscellaneous', merchant: 'Store', transactionDate: new Date('2024-01-30'), description: 'Other' }
        ]);
      }
    }]);
})();