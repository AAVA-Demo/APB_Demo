(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', 'TransactionCacheFactory', function($http, $q, API_CONFIG, TransactionCacheFactory) {
      var self = this;
      self.getTransactions = function(filters) {
        var cacheKey = JSON.stringify(filters || {});
        var cached = TransactionCacheFactory.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        var params = {};
        if (filters) {
          if (filters.cardIds) params.cardIds = filters.cardIds.join(',');
          if (filters.startDate) params.startDate = filters.startDate;
          if (filters.endDate) params.endDate = filters.endDate;
          if (filters.minAmount) params.minAmount = filters.minAmount;
          if (filters.maxAmount) params.maxAmount = filters.maxAmount;
          if (filters.categories) params.categories = filters.categories.join(',');
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          TransactionCacheFactory.put(cacheKey, response.data);
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      };
      self.getTransactionById = function(transactionId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '/' + transactionId, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching transaction detail:', error);
          return $q.reject(error);
        });
      };
    }]);
})();