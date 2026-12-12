(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['TransactionDataFactory', 'DataAggregationService', '$q', function(TransactionDataFactory, DataAggregationService, $q) {
      this.getSpendingAnalytics = function(timeFilter) {
        return TransactionDataFactory.fetchTransactions(timeFilter).then(function(transactions) {
          var categoryBreakdown = DataAggregationService.aggregateByCategory(transactions);
          var monthlyTrend = DataAggregationService.aggregateByMonth(transactions);
          var cardWiseSpend = DataAggregationService.aggregateByCard(transactions);
          var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          return {
            totalSpend: totalSpend,
            categoryBreakdown: categoryBreakdown,
            monthlyTrend: monthlyTrend,
            cardWiseSpend: cardWiseSpend
          };
        });
      };
    }]);
})();