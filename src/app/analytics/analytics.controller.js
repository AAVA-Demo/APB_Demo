(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
    const vm = this;
    vm.categorySpending = [];
    vm.monthlyTrend = [];
    vm.loading = true;

    function loadAnalytics() {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics().then(data => {
        vm.categorySpending = data.categorySpending;
        vm.monthlyTrend = data.monthlyTrend;
        vm.loading = false;
      }).catch(() => {
        vm.loading = false;
      });
    }

    loadAnalytics();
  }]);
})();