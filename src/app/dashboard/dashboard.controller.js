(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['KPICalculationService', '$scope', '$interval', function(KPICalculationService, $scope, $interval) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    vm.loadKPIs = function() {
      vm.loading = true;
      KPICalculationService.calculateKPIs().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPI data. Please try again.';
        vm.loading = false;
      });
    };
    vm.loadKPIs();
    var refreshInterval = $interval(function() {
      vm.loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();