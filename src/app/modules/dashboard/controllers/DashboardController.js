(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'KPICalculatorFactory', 'NotificationService', function($scope, CreditCardService, KPICalculatorFactory, NotificationService) {
      var vm = this;
      vm.cards = [];
      vm.kpis = {};
      vm.loading = true;
      vm.init = function() {
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPICalculatorFactory.calculateKPIs(cards);
            vm.loading = false;
          })
          .catch(function(error) {
            NotificationService.error('Failed to load credit card data');
            vm.loading = false;
          });
      };
      vm.init();
    }]);
})();