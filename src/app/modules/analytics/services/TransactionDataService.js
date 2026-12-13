(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionDataService', ['$q', 'MockDataService', function($q, MockDataService) {
      var self = this;
      self.getTransactions = function(dateRange) {
        var deferred = $q.defer();
        try {
          var transactions = MockDataService.getTransactions();
          if (dateRange && dateRange.from && dateRange.to) {
            transactions = transactions.filter(function(t) {
              return t.transactionDate >= dateRange.from && t.transactionDate <= dateRange.to;
            });
          }
          deferred.resolve(transactions);
        } catch (error) {
          deferred.reject(error);
        }
        return deferred.promise;
      };
    }]);
})();