(function() {
  'use strict';
  angular.module('transactionManagement')
    .service('TransactionService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getTransactions = function(filterParams) {
        return ApiFactory.get('/api/transactions').then(function(response) {
          return response.data;
        });
      };
      this.getTransactionById = function(id) {
        return ApiFactory.get('/api/transactions/' + id).then(function(response) {
          return response.data;
        });
      };
    }]);
})();