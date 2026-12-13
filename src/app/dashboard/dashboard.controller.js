(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['$scope', 'KPIAggregationService', 'DataRefreshService', function($scope, KPIAggregationService, DataRefreshService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      KPIAggregationService.getKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPI data';
        vm.loading = false;
      });
    }
    loadKPIs();
    DataRefreshService.startPolling(function(kpis) {
      vm.kpis = kpis;
      $scope.$apply();
    });
    $scope.$on('$destroy', function() {
      DataRefreshService.stopPolling();
    });
  }]);
})();