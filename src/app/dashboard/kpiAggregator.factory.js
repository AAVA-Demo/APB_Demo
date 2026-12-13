(function() {
  'use strict';
  angular.module('app.dashboard')
  .factory('kpiAggregator', [function() {
    return {
      calculateKPIs: function(cards) {
        if (!cards || cards.length === 0) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0
          };
        }
        const totalCreditLimit = cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
        const totalAvailableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
        const totalOutstandingAmount = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);
        const monthlySpend = cards.reduce((sum, card) => sum + (card.currentBalance || 0), 0);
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