(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['KPIService', '$scope', '$interval', function(KPIService, $scope, $interval) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpiData = null;
      
      function loadDashboard() {
        vm.loading = true;
        KPIService.getDashboardKPIs()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      
      loadDashboard();
      
      var refreshInterval = $interval(function() {
        KPIService.getDashboardKPIs()
          .then(function(data) {
            vm.kpiData = data;
          });
      }, 60000);
      
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();