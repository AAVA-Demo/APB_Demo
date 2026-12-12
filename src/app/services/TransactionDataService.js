(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('transactionCache');
    this.getTransactions = function(dateRange) {
      var cacheKey = 'txn_' + (dateRange ? dateRange.startDate + '_' + dateRange.endDate : 'all');
      var cached = cache.get(cacheKey);
      if (cached) return $q.resolve(cached);
      var params = {};
      if (dateRange) {
        params.startDate = dateRange.startDate;
        params.endDate = dateRange.endDate;
      }
      return $http.get('/api/transactions', { params: params }).then(function(response) {
        cache.put(cacheKey, response.data, { maxAge: 300000 });
        return response.data;
      });
    };
    this.getTransactionsByCard = function(cardId, dateRange) {
      var params = { cardId: cardId };
      if (dateRange) {
        params.startDate = dateRange.startDate;
        params.endDate = dateRange.endDate;
      }
      return $http.get('/api/transactions', { params: params }).then(function(response) {
        return response.data;
      });
    };
  }]);
})();