(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['CreditCardAggregationService', '$scope', function(CreditCardAggregationService, $scope) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.loadKPIs = function() {
        vm.loading = true;
        vm.error = null;
        CreditCardAggregationService.getAggregatedKPIs().then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.refreshKPIs = function() {
        CreditCardAggregationService.refreshKPIs().then(function(kpis) {
          vm.kpis = kpis;
          $scope.$apply();
        });
      };
      vm.loadKPIs();
    }]);
})();