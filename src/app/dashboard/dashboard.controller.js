(function() {
  'use strict';
  angular.module('dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      const vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      const userId = 'user123';
      function loadKPIs() {
        DashboardService.getKPIs(userId)
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
            $scope.$apply();
          });
      }
      loadKPIs();
      const refreshInterval = $interval(function() {
        DashboardService.getKPIs(userId)
          .then(function(data) {
            vm.kpiData = data;
          })
          .catch(function(error) {
            console.error('Auto-refresh failed:', error);
          });
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
  DashboardController.$inject = ['$scope', '$interval', 'DashboardService'];
})();