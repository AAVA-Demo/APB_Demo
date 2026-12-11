(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      let refreshInterval;
      vm.init = function() {
        if (!AuthService.isAuthenticated()) {
          vm.error = 'Authentication required';
          vm.loading = false;
          return;
        }
        vm.fetchKPIs();
        refreshInterval = $interval(function() {
          vm.fetchKPIs();
        }, 30000);
      };
      vm.fetchKPIs = function() {
        vm.loading = true;
        vm.error = null;
        DashboardService.fetchKPIs()
          .then(function(data) {
            vm.kpis = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      vm.refresh = function() {
        vm.fetchKPIs();
      };
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.init();
    }]);
})();