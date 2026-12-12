(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .service('TransactionDataService', ['$http', '$cacheFactory', '$q', TransactionDataService]);
  function TransactionDataService($http, $cacheFactory, $q) {
    var service = this;
    var cache = $cacheFactory('transactionCache', { capacity: 20 });
    service.getTransactions = function(startDate, endDate, category) {
      var cacheKey = startDate + '_' + endDate + '_' + (category || 'all');
      var cachedData = cache.get(cacheKey);
      if (cachedData) {
        return $q.resolve(cachedData);
      }
      var params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (category) params.category = category;
      return $http.get('/api/transactions', { params: params })
        .then(function(response) {
          cache.put(cacheKey, response.data);
          setTimeout(function() {
            cache.remove(cacheKey);
          }, 300000);
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
  }
})();