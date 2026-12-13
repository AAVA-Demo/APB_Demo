(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      let refreshInterval;

      function loadKpis() {
        vm.loading = true;
        KpiAggregationService.getConsolidatedKpis()
          .then(function(data) {
            vm.kpis = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }

      vm.refresh = function() {
        loadKpis();
      };

      loadKpis();
      refreshInterval = $interval(loadKpis, 30000);

      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();