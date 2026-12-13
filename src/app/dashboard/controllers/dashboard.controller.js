(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['KPIAggregationService', 'CreditCardDataFactory', function(KPIAggregationService, CreditCardDataFactory) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      KPIAggregationService.getKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();