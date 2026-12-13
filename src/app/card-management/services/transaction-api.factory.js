(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('TransactionApiFactory', TransactionApiFactory);
  TransactionApiFactory.$inject = ['$q', 'MockDataService'];
  function TransactionApiFactory($q, MockDataService) {
    return {
      fetchTransactions: function(cardId, page, pageSize) {
        var deferred = $q.defer();
        setTimeout(function() {
          var allTransactions = MockDataService.getTransactions();
          var filtered = cardId ? allTransactions.filter(function(txn) {
            return txn.cardId === cardId;
          }) : allTransactions;
          if (page && pageSize) {
            var start = (page - 1) * pageSize;
            var end = start + pageSize;
            var paginated = filtered.slice(start, end);
            deferred.resolve({
              transactions: paginated,
              totalCount: filtered.length,
              pageNumber: page,
              pageSize: pageSize
            });
          } else {
            deferred.resolve({
              transactions: filtered,
              totalCount: filtered.length
            });
          }
        }, 200);
        return deferred.promise;
      }
    };
  }
})();