(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadKpiData = function() {
        vm.loading = true;
        KpiAggregationService.getKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPI data. Please try again.';
            vm.loading = false;
          });
      };
      vm.loadKpiData();
      var refreshInterval = $interval(function() {
        vm.loadKpiData();
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();