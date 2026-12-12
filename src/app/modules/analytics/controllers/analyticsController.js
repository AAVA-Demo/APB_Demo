(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('analyticsController', ['$scope', 'analyticsService', 'analyticsEngineFactory', function($scope, analyticsService, analyticsEngineFactory) {
      const vm = this;
      vm.analyticsData = {};
      vm.loading = true;
      vm.error = null;
      vm.dateRange = null;
      vm.monthlyChartData = [];
      vm.monthlyChartLabels = [];
      vm.categoryChartData = [];
      vm.categoryChartLabels = [];
      vm.transactions = [];
      function loadAnalytics() {
        vm.loading = true;
        analyticsService.fetchTransactions(vm.dateRange).then(function(transactions) {
          vm.transactions = transactions;
          const monthlySpendTrend = analyticsEngineFactory.aggregateByMonth(transactions);
          const categoryWiseSpend = analyticsEngineFactory.aggregateByCategory(transactions);
          vm.analyticsData = {
            monthlySpendTrend: monthlySpendTrend,
            categoryWiseSpend: categoryWiseSpend,
            transactionHistory: transactions
          };
          vm.monthlyChartLabels = monthlySpendTrend.map(function(item) { return item.month; });
          vm.monthlyChartData = monthlySpendTrend.map(function(item) { return item.totalSpend; });
          vm.categoryChartLabels = categoryWiseSpend.map(function(item) { return item.category; });
          vm.categoryChartData = categoryWiseSpend.map(function(item) { return item.totalSpend; });
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
      }
      vm.refresh = function() {
        analyticsService.clearCache();
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();