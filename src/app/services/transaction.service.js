(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionService', ['$http', '$q', function($http, $q) {
    const cache = {};
    return {
      getTransactions: function(cardIds) {
        const cacheKey = cardIds ? cardIds.join(',') : 'all';
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        const params = cardIds && cardIds.length > 0 ? { cardIds: cardIds.join(',') } : {};
        return $http.get('/api/transactions', { params: params }).then(function(response) {
          cache[cacheKey] = response.data;
          return response.data;
        });
      },
      getTransactionById: function(id) {
        return $http.get('/api/transactions/' + id).then(function(response) {
          return response.data;
        });
      }
    };
  }]);
})();