(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      vm.loading = true;
      DashboardService.loadKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIs();
    var refreshInterval = $interval(loadKPIs, 300000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();