(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    const loadKPIs = () => {
      DashboardService.getKPIs().then(data => {
        vm.kpis = data;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    loadKPIs();
    const refreshInterval = $interval(loadKPIs, 30000);
    $scope.$on('$destroy', () => {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();