(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['TransactionAPI', 'TransactionCategorizationService', 'MonthlyAggregationService', '$scope', function(TransactionAPI, TransactionCategorizationService, MonthlyAggregationService, $scope) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryData = null;
    vm.trendData = null;
    function loadAnalytics() {
      vm.loading = true;
      TransactionAPI.getTransactions().then(function(transactions) {
        var categorized = TransactionCategorizationService.categorizeTransactions(transactions);
        var categoryMap = {};
        var totalSpend = 0;
        categorized.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = { category: t.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[t.category].totalAmount += t.amount;
          categoryMap[t.category].transactionCount += 1;
          totalSpend += t.amount;
        });
        vm.categoryData = Object.values(categoryMap).map(function(c) {
          c.percentage = (c.totalAmount / totalSpend * 100).toFixed(2);
          return c;
        });
        return MonthlyAggregationService.aggregateByMonth(categorized);
      }).then(function(trends) {
        vm.trendData = trends;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    loadAnalytics();
  }]);
})();