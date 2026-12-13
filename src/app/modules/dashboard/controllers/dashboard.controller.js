(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        vm.loading = true;
        KPIAggregationService.getKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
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
    }]);
})();