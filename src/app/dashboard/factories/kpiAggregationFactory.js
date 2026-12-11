(function() {
  'use strict';
  angular.module('creditCardApp').factory('kpiAggregationFactory', [function() {
    return {
      calculateKPIs: function(cards, transactions) {
        const totalCreditLimit = cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
        const totalOutstandingAmount = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);
        const totalAvailableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
        const monthlySpend = transactions.reduce((sum, txn) => sum + (txn.totalSpend || 0), 0);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstandingAmount: totalOutstandingAmount
        };
      }
    };
  }]);
})();