(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      var cache = $cacheFactory('transactionCache');
      var service = {
        getCategorizedTransactions: getCategorizedTransactions
      };
      return service;

      function getCategorizedTransactions(dateRange) {
        var cacheKey = 'categorized_' + (dateRange ? dateRange.start + '_' + dateRange.end : 'all');
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        var params = {};
        if (dateRange) {
          params.startDate = dateRange.start;
          params.endDate = dateRange.end;
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.categorizedTransactions, {params: params})
          .then(function(response) {
            cache.put(cacheKey, response.data);
            setTimeout(function() {
              cache.remove(cacheKey);
            }, 300000);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching categorized transactions:', error);
            return [];
          });
      }
    }]);
})();