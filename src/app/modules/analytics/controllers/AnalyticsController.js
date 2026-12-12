(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      var vm = this;
      vm.monthlyTrendData = null;
      vm.categoryData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = { startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)), endDate: new Date() };
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data) {
          vm.monthlyTrendData = data.monthlyTrends;
          vm.categoryData = data.categorySpending;
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      }
      loadAnalytics();
      vm.refreshAnalytics = function() {
        loadAnalytics();
      };
    }]);
})();