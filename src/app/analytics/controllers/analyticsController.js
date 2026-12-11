(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsController', ['$scope', '$location', 'transactionService', 'analyticsEngineService', AnalyticsController]);
  function AnalyticsController($scope, $location, transactionService, analyticsEngineService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryData = [];
    vm.trendData = [];
    vm.viewCategoryDetails = () => {
      $location.path('/analytics/category');
    };
    vm.viewTrendDetails = () => {
      $location.path('/analytics/trends');
    };
    const init = () => {
      transactionService.getTransactions('user123', 12).then(transactions => {
        vm.categoryData = analyticsEngineService.aggregateByCategory(transactions);
        vm.trendData = analyticsEngineService.calculateMonthlyTrends(transactions);
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load analytics data.';
        vm.loading = false;
        console.error('Analytics error:', err);
      });
    };
    init();
  }
})();