(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'KPICalculatorFactory', function($scope, CreditCardService, KPICalculatorFactory) {
      const vm = this;
      vm.cards = [];
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPICalculatorFactory.calculateKPIs(cards);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit card data. Please try again.';
            vm.loading = false;
            console.error('Error loading cards:', error);
          });
      };
      vm.refreshData = function() {
        vm.loading = true;
        vm.error = null;
        CreditCardService.clearCache();
        vm.init();
      };
      vm.init();
    }]);
})();