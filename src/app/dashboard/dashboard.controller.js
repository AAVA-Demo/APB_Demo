(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.lastRefresh = null;
      function loadKPIs() {
        vm.loading = true;
        vm.error = null;
        DashboardService.getKPIs().then(function(data) {
          vm.kpiData = data;
          vm.lastRefresh = new Date();
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
      }
      loadKPIs();
      var refreshInterval = $interval(function() {
        DashboardService.refreshKPIs().then(function(data) {
          vm.kpiData = data;
          vm.lastRefresh = new Date();
        });
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();