(function() {
  'use strict';
  angular.module('creditCardApp').service('kpiCalculationService', [function() {
    this.calculateKPIs = function(cardSummaries) {
      if (!cardSummaries || cardSummaries.length === 0) {
        return {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0, utilizationPercentage: 0, cardCount: 0};
      }
      const totalCreditLimit = cardSummaries.reduce((sum, card) => sum + card.creditLimit, 0);
      const availableCredit = cardSummaries.reduce((sum, card) => sum + card.availableCredit, 0);
      const outstandingAmount = cardSummaries.reduce((sum, card) => sum + card.outstandingAmount, 0);
      const monthlySpend = cardSummaries.reduce((sum, card) => sum + card.currentMonthSpend, 0);
      const utilizationPercentage = totalCreditLimit > 0 ? ((outstandingAmount / totalCreditLimit) * 100).toFixed(2) : 0;
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: outstandingAmount,
        utilizationPercentage: parseFloat(utilizationPercentage),
        cardCount: cardSummaries.length
      };
    };
  }]);
})();