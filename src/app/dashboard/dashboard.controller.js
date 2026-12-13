(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardKPIController', ['KPIAggregationService', '$scope', function(KPIAggregationService, $scope) {
      const vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        KPIAggregationService.getKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard KPIs';
            vm.loading = false;
            $scope.$apply();
          });
      };
      vm.formatCurrency = function(value) {
        return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.init();
    }]);
})();