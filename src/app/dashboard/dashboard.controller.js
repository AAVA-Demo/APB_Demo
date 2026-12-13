(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'KPIAggregatorFactory', function($scope, CreditCardService, KPIAggregatorFactory) {
      const vm = this;
      vm.kpis = [];
      vm.cards = [];
      vm.loading = true;
      vm.error = null;

      vm.init = function() {
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPIAggregatorFactory.calculateKPIs(cards);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit card data';
            vm.loading = false;
          });
      };

      vm.init();
    }]);
})();