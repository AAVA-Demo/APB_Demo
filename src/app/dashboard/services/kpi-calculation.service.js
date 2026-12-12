(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPICalculationService', [function() {
      this.calculateKPIs = function(cards, transactions) {
        var monthlySpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        var totalOutstandingAmount = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
        var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstandingAmount: totalOutstandingAmount,
          cardCount: cards.length
        };
      };
    }]);
})();