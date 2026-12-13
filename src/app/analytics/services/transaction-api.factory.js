(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('TransactionApiFactory', TransactionApiFactory);
  TransactionApiFactory.$inject = ['$q', 'MockDataService'];
  function TransactionApiFactory($q, MockDataService) {
    return {
      fetchTransactions: function(dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          var allTransactions = MockDataService.getTransactions();
          var filtered = allTransactions;
          if (dateRange && dateRange.startDate && dateRange.endDate) {
            filtered = allTransactions.filter(function(txn) {
              var txnDate = new Date(txn.transactionDate);
              return txnDate >= new Date(dateRange.startDate) && txnDate <= new Date(dateRange.endDate);
            });
          }
          deferred.resolve({transactions: filtered, totalCount: filtered.length});
        }, 200);
        return deferred.promise;
      }
    };
  }
})();