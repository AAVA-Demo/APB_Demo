(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KPICalculationService', 'CreditCardDataFactory', 'AuthService', '$scope'];
  function DashboardController(KPICalculationService, CreditCardDataFactory, AuthService, $scope) {
    const vm = this;
    vm.kpis = {};
    vm.cards = [];
    vm.errorMessage = '';
    vm.loading = true;
    activate();
    function activate() {
      AuthService.validateSession().then(function() {
        return CreditCardDataFactory.getAllCards();
      }).then(function(cards) {
        vm.cards = cards;
        vm.kpis = KPICalculationService.calculateKPIs(cards);
        vm.loading = false;
      }).catch(function(error) {
        vm.errorMessage = error;
        vm.loading = false;
      });
    }
  }
})();