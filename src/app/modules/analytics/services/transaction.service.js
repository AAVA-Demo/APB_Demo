(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionService', ['ApiFactory', function(ApiFactory) {
      this.getTransactions = function() {
        return ApiFactory.get('/api/transactions').then(function(response) {
          return response.data;
        });
      };
    }]);
})();