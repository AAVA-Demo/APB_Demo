(function() {
  'use strict';
  angular.module('transactionManagement')
    .service('TransactionRepositoryService', ['$q', 'MockDataService', function($q, MockDataService) {
      var self = this;
      self.getTransactions = function(filters) {
        var deferred = $q.defer();
        try {
          var transactions = MockDataService.getTransactions();
          if (filters) {
            if (filters.cardId) {
              transactions = transactions.filter(function(t) {
                return t.cardId === filters.cardId;
              });
            }
            if (filters.category) {
              transactions = transactions.filter(function(t) {
                return t.category === filters.category;
              });
            }
            if (filters.dateFrom && filters.dateTo) {
              transactions = transactions.filter(function(t) {
                return t.transactionDate >= filters.dateFrom && t.transactionDate <= filters.dateTo;
              });
            }
          }
          transactions.sort(function(a, b) {
            return b.transactionDate - a.transactionDate;
          });
          deferred.resolve(transactions);
        } catch (error) {
          deferred.reject(error);
        }
        return deferred.promise;
      };
    }]);
})();