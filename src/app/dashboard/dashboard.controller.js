(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['KpiAggregationService', '$scope', function(KpiAggregationService, $scope) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      KpiAggregationService.getKpiData().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load KPI data. Please try again.';
        vm.loading = false;
      });
    };
    vm.refresh = function() {
      vm.loading = true;
      vm.error = null;
      vm.init();
    };
    vm.init();
  }]);
})();