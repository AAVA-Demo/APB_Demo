(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
    const vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    function loadKpiData() {
      vm.loading = true;
      KpiAggregationService.getKpiData().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKpiData();
    const refreshInterval = $interval(loadKpiData, 30000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }]);
})();