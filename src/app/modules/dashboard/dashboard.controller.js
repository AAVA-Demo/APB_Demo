(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiDataService', 'DataAggregationService', function($scope, $interval, KpiDataService, DataAggregationService) {
      const vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      const loadKpiData = () => {
        vm.loading = true;
        KpiDataService.getKpiData()
          .then(rawData => {
            vm.kpiData = DataAggregationService.aggregateMetrics(rawData);
            vm.loading = false;
            vm.error = null;
          })
          .catch(error => {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      loadKpiData();
      const refreshInterval = $interval(loadKpiData, 60000);
      $scope.$on('$destroy', () => {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();