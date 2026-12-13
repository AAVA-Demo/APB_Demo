(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', ['CreditCardDataService', function(CreditCardDataService) {
      this.calculateKPIs = function(cards) {
        const totalMonthlySpend = cards.reduce((sum, c) => sum + c.currentMonthSpend, 0);
        const totalCreditLimit = cards.reduce((sum, c) => sum + c.creditLimit, 0);
        const totalAvailableCredit = cards.reduce((sum, c) => sum + c.availableCredit, 0);
        const totalOutstanding = cards.reduce((sum, c) => sum + c.outstandingAmount, 0);
        const creditUtilization = totalCreditLimit > 0 ? ((totalOutstanding / totalCreditLimit) * 100).toFixed(2) : 0;
        return {
          totalMonthlySpend: totalMonthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstanding: totalOutstanding,
          creditUtilization: parseFloat(creditUtilization),
          cardCount: cards.length
        };
      };
    }]);
})();