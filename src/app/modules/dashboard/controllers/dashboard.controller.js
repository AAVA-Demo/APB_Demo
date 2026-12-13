(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['DashboardService', '$scope', '$interval', function(DashboardService, $scope, $interval) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    const userId = 'user123';
    const loadKPIs = () => {
      vm.loading = true;
      DashboardService.getKPIs(userId).then(kpis => {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load dashboard KPIs';
        vm.loading = false;
      });
    };
    loadKPIs();
    const refreshInterval = $interval(loadKPIs, 30000);
    $scope.$on('$destroy', () => $interval.cancel(refreshInterval));
  }]);
})();