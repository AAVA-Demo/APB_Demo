(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['$filter', function($filter) {
    const self = this;
    self.calculateKPIs = function(cards) {
      if (!cards || cards.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          creditUtilization: 0
        };
      }
      const totalCreditLimit = cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
      const totalAvailableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
      const totalOutstanding = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);
      const monthlySpend = cards.reduce((sum, card) => sum + (card.currentBalance || 0), 0);
      const creditUtilization = totalCreditLimit > 0 ? ((totalOutstanding / totalCreditLimit) * 100).toFixed(2) : 0;
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstanding: totalOutstanding,
        creditUtilization: parseFloat(creditUtilization)
      };
    };
  }]);
})();