(function() {
  'use strict';
  angular.module('dashboardModule').factory('KPICalculationFactory', [function() {
    return {
      computeKPIs: function(cardSummary, transactionSummary) {
        var totalCreditLimit = 0;
        var availableCredit = 0;
        if (cardSummary && cardSummary.cards) {
          cardSummary.cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
          });
        }
        return {
          monthlySpend: transactionSummary.currentMonthSpend || 0,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: transactionSummary.totalOutstanding || 0,
          lastUpdated: new Date()
        };
      }
    };
  }]);
})();