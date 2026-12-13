(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getTransactionHistory = function(userId, dateRange) {
        var mockTransactions = [
          { id: 't1', date: '2024-01-15', merchant: 'Amazon', amount: 2500, category: 'Shopping' },
          { id: 't2', date: '2024-01-18', merchant: 'Shell Gas', amount: 1200, category: 'Fuel' }
        ];
        return $q.resolve(mockTransactions);
      };
    }]);
})();