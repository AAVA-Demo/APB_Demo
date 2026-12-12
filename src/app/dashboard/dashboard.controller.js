(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', ['KpiCalculationService', 'CreditCardDataFactory', 'AuthService', '$scope', function(KpiCalculationService, CreditCardDataFactory, AuthService, $scope) {
    const vm = this;
    vm.kpiSummary = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      AuthService.validateSession().then(function() {
        return CreditCardDataFactory.fetchAllCards();
      }).then(function(cardArray) {
        vm.kpiSummary = KpiCalculationService.calculateKpis(cardArray);
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.init();
  }]);
})();