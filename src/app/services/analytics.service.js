(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', 'TransactionService', 'API_ENDPOINTS', function($http, $q, TransactionService, API_ENDPOINTS) {
      this.getSpendingData = function(cardId, startDate, endDate) {
        return TransactionService.getAllTransactions().then(function(transactions) {
          let filtered = transactions;
          if (cardId) {
            filtered = filtered.filter(t => t.cardId === cardId);
          }
          if (startDate) {
            filtered = filtered.filter(t => new Date(t.transactionDate) >= new Date(startDate));
          }
          if (endDate) {
            filtered = filtered.filter(t => new Date(t.transactionDate) <= new Date(endDate));
          }
          return filtered;
        });
      };
    }]);
})();