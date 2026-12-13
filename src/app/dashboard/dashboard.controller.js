(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function loadKPIs() {
        vm.loading = true;
        DashboardService.loadKPIs().then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
          vm.error = null;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadKPIs();
      refreshInterval = $interval(loadKPIs, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();