(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/transactions';
      this.fetchTransactions = function() {
        return $http.get(API_BASE)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [
              {transactionId: 'T001', cardId: 'C001', amount: 5000, date: new Date('2024-01-15'), category: 'Food & Dining', description: 'Restaurant'},
              {transactionId: 'T002', cardId: 'C001', amount: 3000, date: new Date('2024-01-20'), category: 'Shopping', description: 'Online Store'},
              {transactionId: 'T003', cardId: 'C002', amount: 2000, date: new Date('2024-01-18'), category: 'Fuel', description: 'Gas Station'}
            ];
            return $q.resolve(mockData);
          });
      };
    }]);
})();