(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['DashboardService', 'AuthService', 'PollingService', '$scope', function(DashboardService, AuthService, PollingService, $scope) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      var pollingInterval = null;
      function loadDashboard() {
        vm.loading = true;
        AuthService.validateSession().then(function() {
          return DashboardService.loadKPIs();
        }).then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadDashboard();
      pollingInterval = PollingService.startPolling(loadDashboard, 30000);
      $scope.$on('$destroy', function() {
        PollingService.stopPolling(pollingInterval);
      });
    }]);
})();