(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['TransactionDataFactory', 'DataProcessingService', function(TransactionDataFactory, DataProcessingService) {
      var self = this;
      self.getCategorySpending = function(dateRange) {
        return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
          return DataProcessingService.aggregateByCategory(transactions);
        });
      };
      self.getMonthlyTrends = function(dateRange) {
        return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
          return DataProcessingService.calculateMonthlyTrends(transactions);
        });
      };
    }]);
})();