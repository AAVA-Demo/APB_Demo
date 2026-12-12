(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', '$q', 'TransactionService', function($scope, $q, TransactionService) {
    const vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    function init() {
      $q.all([
        TransactionService.getCategorySpending(),
        TransactionService.getMonthlyTrends()
      ]).then(results => {
        vm.categoryData = results[0];
        vm.trendData = results[1];
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    init();
  }]);
})();