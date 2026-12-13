(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['KpiAggregationService', '$scope', function(KpiAggregationService, $scope) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        KpiAggregationService.getKpis()
          .then(function(data) {
            vm.kpis = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
      vm.init();
    }]);
})();