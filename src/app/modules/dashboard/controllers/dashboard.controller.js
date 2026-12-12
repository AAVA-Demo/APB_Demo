(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIService', function($scope, $interval, KPIService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      
      function loadKPIs() {
        vm.loading = true;
        vm.error = null;
        KPIService.getMockKPIs()
          .then(function(data) {
            vm.kpis = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard KPIs. Please try again.';
            vm.loading = false;
          });
      }
      
      function startAutoRefresh() {
        refreshInterval = $interval(function() {
          loadKPIs();
        }, 60000);
      }
      
      loadKPIs();
      startAutoRefresh();
      
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();