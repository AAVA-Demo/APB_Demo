(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionAggregationService', ['$http', '$q', function($http, $q) {
      const self = this;
      self.getTransactions = function(params) {
        return $http.get('/api/transactions', { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.aggregateByTimeAndCard = function(transactions) {
        const aggregated = {};
        transactions.forEach(function(txn) {
          const key = txn.cardId + '_' + txn.transactionDate.substring(0, 7);
          if (!aggregated[key]) {
            aggregated[key] = {
              cardId: txn.cardId,
              month: txn.transactionDate.substring(0, 7),
              totalAmount: 0,
              count: 0
            };
          }
          aggregated[key].totalAmount += txn.amount;
          aggregated[key].count += 1;
        });
        return Object.values(aggregated);
      };
    }]);
})();