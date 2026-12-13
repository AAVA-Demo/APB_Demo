(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        vm.loading = true;
        DashboardService.loadKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      loadKPIs();
      const refreshInterval = $interval(loadKPIs, 30000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }]);
})();