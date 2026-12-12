(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['KPIService', '$scope', '$interval', function(KPIService, $scope, $interval) {
    const vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    vm.loadKPIs = function() {
      vm.loading = true;
      vm.error = null;
      KPIService.getKPISummary().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPI data. Please try again.';
        vm.loading = false;
      });
    };
    vm.loadKPIs();
    const refreshInterval = $interval(function() {
      vm.loadKPIs();
    }, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
  DashboardController.$inject = ['KPIService', '$scope', '$interval'];
})();