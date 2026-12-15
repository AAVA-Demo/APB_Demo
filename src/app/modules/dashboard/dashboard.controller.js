(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.isLoading = true;
      vm.error = null;
      function loadKpiData() {
        vm.isLoading = true;
        KpiAggregationService.getKpiData().then(function(data) {
          vm.kpiData = data;
          vm.isLoading = false;
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load KPI data';
          vm.isLoading = false;
          $scope.$apply();
        });
      }
      loadKpiData();
      var refreshInterval = $interval(loadKpiData, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();