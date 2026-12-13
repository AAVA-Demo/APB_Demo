(function() {
  'use strict';
  angular.module('creditCard.dashboard').controller('DashboardController', ['DashboardService', 'KpiCalculatorService', function(DashboardService, KpiCalculatorService) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      vm.loading = true;
      DashboardService.loadKpiData('USER001')
        .then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    };
    vm.init();
  }]);
})();