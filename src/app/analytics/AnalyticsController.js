(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', function($scope, $filter, AnalyticsEngineService) {
    const vm = this;
    vm.chartData = null;
    vm.loading = true;
    vm.error = null;
    vm.startDate = new Date();
    vm.startDate.setMonth(vm.startDate.getMonth() - 12);
    vm.endDate = new Date();
    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsEngineService.getSpendingAnalytics(vm.startDate, vm.endDate).then(function(data) {
        vm.chartData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.loadAnalytics();
  }]);
})();