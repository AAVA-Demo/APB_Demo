(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['DashboardService', '$scope', '$interval', function(DashboardService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.lastRefreshed = null;
      var refreshInterval;
      function loadKPIData() {
        vm.loading = true;
        DashboardService.getKPIData()
          .then(function(data) {
            vm.kpiData = data;
            vm.lastRefreshed = new Date();
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      vm.refresh = function() {
        loadKPIData();
      };
      loadKPIData();
      refreshInterval = $interval(function() {
        loadKPIData();
      }, 10000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();