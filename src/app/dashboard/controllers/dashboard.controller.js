(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['DashboardService', '$scope', '$interval', function(DashboardService, $scope, $interval) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.loadKPIs = function() {
        vm.loading = true;
        DashboardService.getKPIs().then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
      };
      vm.loadKPIs();
      var refreshInterval = $interval(function() {
        vm.loadKPIs();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();