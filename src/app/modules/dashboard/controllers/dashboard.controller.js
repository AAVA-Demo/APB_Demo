(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', 'AuthService', function($scope, $interval, DashboardService, AuthService) {
      const vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      let refreshInterval;
      vm.loadKPIs = function() {
        vm.loading = true;
        const userId = AuthService.getUserId();
        DashboardService.loadKPIs(userId)
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
            console.error('Dashboard load error:', err);
          });
      };
      vm.loadKPIs();
      refreshInterval = $interval(function() {
        const userId = AuthService.getUserId();
        DashboardService.loadKPIs(userId)
          .then(function(data) {
            vm.kpiData = data;
          })
          .catch(function(err) {
            console.error('Auto-refresh error:', err);
          });
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();