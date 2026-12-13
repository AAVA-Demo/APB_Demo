(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('AnalyticsDashboardService', ['DataAggregationService', 'CategorizationService', 'TransactionDataFactory', '$q', function(DataAggregationService, CategorizationService, TransactionDataFactory, $q) {
    var self = this;
    self.getSpendingAnalytics = function() {
      return TransactionDataFactory.fetchTransactions().then(function(transactions) {
        var categorized = CategorizationService.categorizeTransactions(transactions);
        var categoryData = DataAggregationService.aggregateByCategory(categorized);
        var monthlyTrends = DataAggregationService.aggregateMonthlyTrends(categorized);
        return {
          categoryBreakdown: categoryData,
          monthlyTrends: monthlyTrends,
          totalTransactions: transactions.length
        };
      });
    };
    self.getCategoryDetails = function(category) {
      return TransactionDataFactory.fetchTransactions().then(function(transactions) {
        var categorized = CategorizationService.categorizeTransactions(transactions);
        return categorized.filter(function(txn) { return txn.category === category; });
      });
    };
  }]);
})();