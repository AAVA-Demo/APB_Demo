(function() {
  'use strict';
  angular.module('dashboard.module').controller('DashboardController', ['KpiAggregationService', '$scope', DashboardController]);
  function DashboardController(KpiAggregationService, $scope) {
    var vm = this;
    vm.kpis = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      vm.loading = true;
      KpiAggregationService.getKpis().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.refresh = function() {
      vm.init();
    };
    vm.init();
  }
})();