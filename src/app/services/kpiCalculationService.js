(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('kpiCalculationService', [function() {
      this.calculateKPIs = function(cardsSummary, transactions) {
        var monthlySpend = transactions.reduce(function(sum, txn) {
          return sum + (txn.amount || 0);
        }, 0);
        var totalCreditLimit = cardsSummary.reduce(function(sum, card) {
          return sum + (card.creditLimit || 0);
        }, 0);
        var availableCredit = cardsSummary.reduce(function(sum, card) {
          return sum + (card.availableCredit || 0);
        }, 0);
        var outstandingAmount = cardsSummary.reduce(function(sum, card) {
          return sum + (card.outstandingAmount || 0);
        }, 0);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date().toISOString()
        };
      };
    }]);
})();