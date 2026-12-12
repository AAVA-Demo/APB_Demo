(function() {
  'use strict';
  angular.module('transactionModule')
    .service('TransactionService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      var self = this;
      var cache = $cacheFactory('transactionCache');
      self.getTransactions = function(page, size) {
        var deferred = $q.defer();
        var cacheKey = 'transactions_' + page + '_' + size;
        var cached = cache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {
          params: { page: page, size: size },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Transaction fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getTransactionById = function(id) {
        var deferred = $q.defer();
        var cacheKey = 'transaction_' + id;
        var cached = cache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '/' + id, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Transaction detail fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();