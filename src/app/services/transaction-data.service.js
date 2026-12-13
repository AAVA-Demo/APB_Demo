(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['TransactionAPIFactory', '$q', '$cacheFactory', function(TransactionAPIFactory, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('transactionCache');
      self.getTransactions = function(dateRange) {
        const cacheKey = dateRange.startDate + '_' + dateRange.endDate;
        const cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return TransactionAPIFactory.fetchTransactions(dateRange).then(function(transactions) {
          cache.put(cacheKey, transactions);
          return transactions;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();