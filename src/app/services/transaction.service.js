(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['AnalyticsApiService', '$cacheFactory', function(AnalyticsApiService, $cacheFactory) {
    var self = this;
    var cache = $cacheFactory('transactionCache');
    self.getTransactions = function(dateRange) {
      var cacheKey = JSON.stringify(dateRange || {});
      var cached = cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp < 300000)) {
        return Promise.resolve(cached.data);
      }
      return AnalyticsApiService.fetchTransactions(dateRange).then(function(transactions) {
        cache.put(cacheKey, {data: transactions, timestamp: Date.now()});
        return transactions;
      });
    };
  }]);
})();