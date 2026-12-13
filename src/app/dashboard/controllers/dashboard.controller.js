(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', DashboardController]);
  function DashboardController($scope, $interval, KpiAggregationService) {
    const vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.error = null;
    function loadKpis() {
      vm.loading = true;
      KpiAggregationService.getKpis()
        .then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load KPI data';
          vm.loading = false;
        });
    }
    loadKpis();
    const refreshInterval = $interval(loadKpis, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();