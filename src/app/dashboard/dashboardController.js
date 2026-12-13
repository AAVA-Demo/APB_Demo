(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['dashboardService', '$scope', '$interval', function(dashboardService, $scope, $interval) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function loadData() {
        vm.loading = true;
        dashboardService.loadDashboardData().then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadData();
      var refreshInterval = $interval(function() {
        dashboardService.invalidateCache();
        loadData();
      }, 5 * 60 * 1000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.manualRefresh = function() {
        dashboardService.invalidateCache();
        loadData();
      };
    }]);
})();