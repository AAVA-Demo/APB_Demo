(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KPIAggregationService', 'DataRefreshService', '$scope'];
  function DashboardController(KPIAggregationService, DataRefreshService, $scope) {
    var vm = this;
    vm.kpis = null;
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadKPIs();
      DataRefreshService.startPolling(function(kpis) {
        vm.kpis = kpis;
      }, 30000);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopPolling();
      });
    }
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      KPIAggregationService.getKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    }
  }
})();