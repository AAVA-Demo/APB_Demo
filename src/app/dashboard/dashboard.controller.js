(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function loadKpiData() {
        vm.loading = true;
        DashboardService.getKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      loadKpiData();
      var refreshInterval = $interval(function() {
        loadKpiData();
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();