(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('dashboardController', ['dashboardService', 'authService', '$scope', '$interval', function(dashboardService, authService, $scope, $interval) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.loadKPIs = () => {
        vm.loading = true;
        const userId = authService.getUserId();
        dashboardService.getKPIs(userId).then(kpis => {
          vm.kpis = kpis;
          vm.loading = false;
          $scope.$apply();
        }).catch(err => {
          console.error('Error loading KPIs:', err);
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.loadKPIs();
      const refreshInterval = $interval(() => {
        vm.loadKPIs();
      }, 300000);
      $scope.$on('$destroy', () => {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();