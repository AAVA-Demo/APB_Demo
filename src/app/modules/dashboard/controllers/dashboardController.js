(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['$scope', '$interval', 'dashboardService', function($scope, $interval, dashboardService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.lastRefreshed = null;
      function loadKPIs() {
        vm.loading = true;
        dashboardService.loadKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.lastRefreshed = new Date();
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      loadKPIs();
      const refreshInterval = $interval(loadKPIs, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.refresh = loadKPIs;
    }]);
})();