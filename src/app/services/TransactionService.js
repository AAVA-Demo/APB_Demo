(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['TransactionDataFactory', 'FilterSortService', '$q', function(TransactionDataFactory, FilterSortService, $q) {
      this.getTransactions = function(filterCriteria) {
        var deferred = $q.defer();
        TransactionDataFactory.fetchTransactions().then(function(transactions) {
          if (filterCriteria) {
            transactions = FilterSortService.applyFilters(transactions, filterCriteria);
          }
          deferred.resolve(transactions);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();