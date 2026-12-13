(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionHistoryFactory', ['$http', '$cacheFactory', '$q', function($http, $cacheFactory, $q) {
      const cache = $cacheFactory('transactionHistoryCache');
      const API_BASE = '/api/cards';
      return {
        getTransactions: function(cardId) {
          const cachedData = cache.get(cardId);
          if (cachedData) {
            return $q.resolve(cachedData);
          }
          return $http.get(API_BASE + '/' + cardId + '/transactions')
            .then(function(response) {
              cache.put(cardId, response.data);
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transaction history:', error);
              return $q.reject(error);
            });
        },
        clearCache: function(cardId) {
          if (cardId) {
            cache.remove(cardId);
          } else {
            cache.removeAll();
          }
        }
      };
    }]);
  TransactionHistoryFactory.$inject = ['$http', '$cacheFactory', '$q'];
})();