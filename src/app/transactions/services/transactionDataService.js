(function() {
  'use strict';
  angular.module('transactionModule')
    .service('transactionDataService', ['$http', '$q', 'transactionRepositoryService', function($http, $q, transactionRepositoryService) {
      this.getTransactions = function(cardId, page, pageSize) {
        return transactionRepositoryService.fetchTransactions(cardId, page, pageSize);
      };
    }]);
})();