(function() {
  'use strict';
  angular.module('dashboard.financialModule')
    .controller('FinancialDashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
      const vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function loadKpiData() {
        if (!AuthService.isAuthenticated()) {
          vm.error = 'User not authenticated';
          vm.loading = false;
          return;
        }
        DashboardService.getKpiData().then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadKpiData();
      const refreshInterval = $interval(loadKpiData, 300000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }]);
})();