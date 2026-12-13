(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['dashboardService', '$scope', '$interval', function(dashboardService, $scope, $interval) {
      const vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      const userId = 'user123';
      function loadDashboard() {
        vm.loading = true;
        dashboardService.loadKPIs(userId)
          .then(kpis => {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      loadDashboard();
      const refreshInterval = $interval(() => {
        dashboardService.loadKPIs(userId).then(kpis => {
          vm.kpis = kpis;
        });
      }, 30000);
      $scope.$on('$destroy', () => {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();