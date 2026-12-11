(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataService', 'CategorizationService', function($scope, $filter, TransactionDataService, CategorizationService) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.startDate = new Date();
      vm.startDate.setMonth(vm.startDate.getMonth() - 12);
      vm.endDate = new Date();
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        const startDateStr = $filter('date')(vm.startDate, 'yyyy-MM-dd');
        const endDateStr = $filter('date')(vm.endDate, 'yyyy-MM-dd');
        TransactionDataService.getTransactions(startDateStr, endDateStr).then(function(transactions) {
          vm.categoryData = CategorizationService.categorizeTransactions(transactions);
          vm.monthlyTrends = CategorizationService.getMonthlyTrends(transactions);
          vm.loading = false;
          vm.renderCharts();
        }, function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
      }
      vm.renderCharts = function() {
        vm.categoryChartLabels = vm.categoryData.map(function(c) { return c.categoryName; });
        vm.categoryChartData = vm.categoryData.map(function(c) { return c.totalSpend; });
        vm.trendChartLabels = vm.monthlyTrends.map(function(t) { return t.month; });
        vm.trendChartData = [vm.monthlyTrends.map(function(t) { return t.totalSpend; })];
        vm.trendChartSeries = ['Monthly Spend'];
      };
      loadAnalytics();
    }]);
})();