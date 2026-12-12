(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', 'DashboardService', 'RefreshService', function($scope, DashboardService, RefreshService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      vm.loading = true;
      DashboardService.getKPIData().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
        vm.error = null;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIs();
    RefreshService.startAutoRefresh(function(data) {
      vm.kpis = data;
      $scope.$apply();
    }, 30000);
    $scope.$on('$destroy', function() {
      RefreshService.stopAutoRefresh();
    });
  }]);
})();