(function() {
  'use strict';
  angular.module('creditCard.analytics').service('AnalyticsService', ['$q', 'TransactionDataFactory', 'SpendingCalculatorService', function($q, TransactionDataFactory, SpendingCalculatorService) {
    var self = this;
    self.getSpendingAnalytics = function(userId) {
      var deferred = $q.defer();
      TransactionDataFactory.fetchTransactions(userId)
        .then(function(transactions) {
          var categorySpending = SpendingCalculatorService.calculateCategorySpending(transactions);
          var monthlyTrends = SpendingCalculatorService.calculateMonthlyTrends(transactions);
          deferred.resolve({
            categorySpending: categorySpending,
            monthlyTrends: monthlyTrends
          });
        })
        .catch(function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();