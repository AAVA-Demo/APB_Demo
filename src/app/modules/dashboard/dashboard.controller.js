(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KPICalculationService', 'CreditCardDataFactory', 'TransactionService'];
  function DashboardController(KPICalculationService, CreditCardDataFactory, TransactionService) {
    var vm = this;
    vm.kpis = {};
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      vm.loading = true;
      CreditCardDataFactory.getCards()
        .then(function(cards) {
          vm.cards = cards;
          return TransactionService.getRecentTransactions('current_month');
        })
        .then(function(transactions) {
          vm.kpis = KPICalculationService.calculateKPIs(vm.cards, transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard initialization error:', error);
        });
    };
    vm.init();
  }
})();