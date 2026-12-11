(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['ApiFactory', '$q', '$cacheFactory', function(ApiFactory, $q, $cacheFactory) {
      const cache = $cacheFactory('transactionDataCache');
      this.getTransactions = function(startDate, endDate) {
        const cacheKey = 'transactions_' + startDate + '_' + endDate;
        const cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        const deferred = $q.defer();
        ApiFactory.get('/transactions', { start: startDate, end: endDate }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();