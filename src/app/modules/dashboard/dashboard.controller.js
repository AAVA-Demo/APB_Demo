(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', DashboardController]);
  function DashboardController($scope, $interval, KpiAggregationService) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    vm.loadKpiData = function() {
      vm.loading = true;
      KpiAggregationService.getKpiData().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    vm.loadKpiData();
    var refreshInterval = $interval(function() {
      vm.loadKpiData();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();