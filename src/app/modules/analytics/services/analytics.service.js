(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('AnalyticsService', ['TransactionDataService', 'AnalyticsEngineService', '$q', function(TransactionDataService, AnalyticsEngineService, $q) {
    var cachedAnalytics = null;
    this.getSpendingAnalytics = function(forceRefresh) {
      if (cachedAnalytics && !forceRefresh) {
        return $q.resolve(cachedAnalytics);
      }
      return TransactionDataService.fetchTransactions().then(function(transactions) {
        var categorySpending = AnalyticsEngineService.aggregateByCategory(transactions);
        var monthlyTrends = AnalyticsEngineService.calculateMonthlyTrends(transactions);
        cachedAnalytics = {categorySpending: categorySpending, monthlyTrends: monthlyTrends};
        return cachedAnalytics;
      });
    };
  }]);
})();