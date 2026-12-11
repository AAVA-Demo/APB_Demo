(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        if (!AuthService.isAuthenticated()) {
          vm.error = 'Not authenticated';
          vm.loading = false;
          return;
        }
        var userId = AuthService.getUserId();
        DashboardService.getKPIData(userId).then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load KPI data';
          vm.loading = false;
          $scope.$apply();
        });
      }
      loadKPIs();
      var refreshInterval = $interval(loadKPIs, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) $interval.cancel(refreshInterval);
      });
    }]);
})();