(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', '$interval', 'AuthService', 'DataAggregationService', 'KpiCalculationService'];
  function DashboardController($scope, $interval, AuthService, DataAggregationService, KpiCalculationService) {
    var vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.error = null;
    var refreshInterval = null;
    vm.init = function() {
      if (!AuthService.validateSession()) {
        vm.error = 'Session invalid. Please log in.';
        vm.loading = false;
        return;
      }
      vm.loadKpiData();
      refreshInterval = $interval(function() {
        vm.loadKpiData();
      }, 30000);
    };
    vm.loadKpiData = function() {
      vm.loading = true;
      DataAggregationService.getConsolidatedData()
        .then(function(cards) {
          vm.kpiData = KpiCalculationService.calculateKpis(cards);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data.';
          vm.loading = false;
        });
    };
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    vm.init();
  }
})();