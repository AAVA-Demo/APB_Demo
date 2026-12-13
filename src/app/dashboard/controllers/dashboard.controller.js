(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', 'DashboardService', 'KPIAggregationService', function($scope, DashboardService, KPIAggregationService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.kpis = {};
    vm.cards = [];
    vm.init = function() {
      DashboardService.getDashboardData().then(function(data) {
        vm.cards = data.cards || data || [];
        vm.kpis = KPIAggregationService.aggregateKPIs(vm.cards);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again later.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();