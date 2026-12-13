(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$q', 'CreditCardService', 'TransactionService', function($scope, $q, CreditCardService, TransactionService) {
      const vm = this;
      vm.cards = [];
      vm.kpis = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0
      };
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        $q.all([
          CreditCardService.getAllCards(),
          TransactionService.getMonthlySpend()
        ]).then(function(results) {
          vm.cards = results[0];
          vm.kpis.monthlySpend = results[1];
          vm.kpis.totalCreditLimit = vm.cards.reduce((sum, card) => sum + card.totalCreditLimit, 0);
          vm.kpis.totalAvailableCredit = vm.cards.reduce((sum, card) => sum + card.availableCredit, 0);
          vm.kpis.totalOutstanding = vm.cards.reduce((sum, card) => sum + card.outstandingAmount, 0);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();