(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['DashboardService', '$scope', '$interval', function(DashboardService, $scope, $interval) {
    var vm = this;
    vm.kpiMetrics = [];
    vm.loading = true;
    vm.error = null;
    vm.refreshKpiData = function() {
      vm.loading = true;
      vm.error = null;
      return DashboardService.refreshKpiData().then(function(kpis) {
        vm.kpiMetrics = [
          {label: 'Monthly Spend', value: kpis.monthlySpend, unit: '$', trend: 'neutral', trendText: 'This Month', icon: 'fa-shopping-cart'},
          {label: 'Total Credit Limit', value: kpis.totalCreditLimit, unit: '$', trend: 'neutral', trendText: 'All Cards', icon: 'fa-credit-card'},
          {label: 'Available Credit', value: kpis.availableCredit, unit: '$', trend: 'up', trendText: 'Available', icon: 'fa-check-circle'},
          {label: 'Outstanding Amount', value: kpis.outstandingAmount, unit: '$', trend: 'down', trendText: 'To Pay', icon: 'fa-exclamation-triangle'}
        ];
        vm.lastUpdated = kpis.lastUpdated;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    };
    vm.refreshKpiData();
  }]);
})();