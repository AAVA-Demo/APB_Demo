(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
    var vm = this;
    vm.dashboardKPI = null;
    vm.loading = true;
    vm.error = null;
    function loadKPIData() {
      DashboardService.getKPIData().then(function(kpi) {
        vm.dashboardKPI = kpi;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        console.error('Dashboard error:', error);
      });
    }
    loadKPIData();
    var refreshInterval = $interval(function() {
      loadKPIData();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();