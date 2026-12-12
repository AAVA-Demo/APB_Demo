(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      var service = this;
      service.getCardSpend = function(cardId) {
        return $http.get('/api/cards/' + cardId + '/transactions')
          .then(function(response) {
            var transactions = response.data;
            var totalSpend = 0;
            if (Array.isArray(transactions)) {
              transactions.forEach(function(txn) {
                totalSpend += txn.amount || 0;
              });
            }
            return {
              transactions: transactions,
              totalSpend: totalSpend
            };
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();