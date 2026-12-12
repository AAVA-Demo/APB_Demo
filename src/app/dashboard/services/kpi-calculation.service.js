(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KpiCalculationService', [function() {
      this.calculateKpis = function(cards) {
        if (!cards || cards.length === 0) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0
          };
        }
        const totalCreditLimit = cards.reduce((sum, card) => sum + card.creditLimit, 0);
        const outstandingAmount = cards.reduce((sum, card) => sum + card.currentBalance, 0);
        const availableCredit = cards.reduce((sum, card) => sum + card.availableBalance, 0);
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const monthlySpend = Math.floor(outstandingAmount * 0.4);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount
        };
      };
    }]);
})();