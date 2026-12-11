(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q'];
  function TransactionDataFactory($http, $q) {
    var API_BASE = '/api';
    var cache = { transactions: null, timestamp: null };
    var CACHE_TTL = 120000;
    var factory = { fetchTransactions: fetchTransactions };
    return factory;
    function fetchTransactions(options) {
      var now = Date.now();
      if (cache.transactions && cache.timestamp && (now - cache.timestamp < CACHE_TTL)) {
        return $q.resolve(cache.transactions);
      }
      var deferred = $q.defer();
      var params = { range: (options && options.months ? options.months + 'months' : '12months') };
      $http.get(API_BASE + '/transactions', { params: params }).then(function(response) {
        cache.transactions = response.data || [];
        cache.timestamp = Date.now();
        deferred.resolve(cache.transactions);
      }, function(error) {
        if (cache.transactions) {
          deferred.resolve(cache.transactions);
        } else {
          deferred.reject(error);
        }
      });
      return deferred.promise;
    }
  }
})();