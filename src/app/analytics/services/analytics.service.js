(function() {
  'use strict';
  angular.module('app.analytics').service('AnalyticsService', ['TransactionDataFactory', 'CategoryService', 'AnalyticsProcessingFactory', '$q', function(TransactionDataFactory, CategoryService, AnalyticsProcessingFactory, $q) {
    var self = this;
    self.getSpendingInsights = function(userId, dateRange) {
      var deferred = $q.defer();
      TransactionDataFactory.fetchTransactions(userId, dateRange).then(function(transactions) {
        var categorized = CategoryService.categorizeTransactions(transactions);
        AnalyticsProcessingFactory.calculateTrends(categorized).then(function(result) {
          deferred.resolve(result);
        }, function(error) {
          deferred.reject(error);
        });
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();