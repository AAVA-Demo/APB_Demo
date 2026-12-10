(function() {
  'use strict';
  angular.module('creditcard.dashboard').controller('DashboardController', ['$scope', 'CreditCardService', 'AuthService', function($scope, CreditCardService, AuthService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.kpis = {
      totalMonthlySpend: 0,
      totalCreditLimit: 0,
      totalAvailableCredit: 0,
      totalOutstanding: 0
    };
    vm.cards = [];
    function init() {
      CreditCardService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.kpis = cards.reduce((acc, card) => ({
          totalMonthlySpend: acc.totalMonthlySpend + card.monthlySpend,
          totalCreditLimit: acc.totalCreditLimit + card.creditLimit,
          totalAvailableCredit: acc.totalAvailableCredit + card.availableCredit,
          totalOutstanding: acc.totalOutstanding + card.outstandingAmount
        }), {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0});
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    init();
  }]);
})();