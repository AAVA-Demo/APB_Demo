(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q', '$cacheFactory'];
  function TransactionDataFactory($http, $q, $cacheFactory) {
    const cache = $cacheFactory('transactionCache');
    const factory = {
      getTransactions: getTransactions
    };
    return factory;
    function getTransactions(months) {
      months = months || 12;
      const cacheKey = 'transactions_' + months;
      const cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get('/api/transactions', { params: { months: months } }).then(function(response) {
        const transactions = response.data || [];
        cache.put(cacheKey, transactions);
        setTimeout(function() { cache.remove(cacheKey); }, 300000);
        return transactions;
      }).catch(function(error) {
        return $q.reject('Failed to retrieve transactions: ' + (error.data?.message || 'Unknown error'));
      });
    }
  }
})();