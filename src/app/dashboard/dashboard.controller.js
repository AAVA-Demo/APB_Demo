(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.loadKPIs = function() {
        vm.loading = true;
        vm.error = null;
        DashboardService.getKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      vm.loadKPIs();
      const refreshInterval = $interval(function() {
        vm.loadKPIs();
      }, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();