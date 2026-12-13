(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionRepositoryFactory', ['$cacheFactory', function($cacheFactory) {
      const cache = $cacheFactory('transactionCache');

      return {
        checkCache: function(cardId) {
          return cache.get(cardId);
        },
        cacheTransactions: function(cardId, transactions) {
          cache.put(cardId, transactions);
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();