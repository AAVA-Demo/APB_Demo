(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', [function() {
      this.calculateKPIs = function(cardsData, transactions) {
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var monthlySpend = 0;
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        if (transactions && transactions.length > 0) {
          monthlySpend = transactions.filter(function(t) {
            var tDate = new Date(t.transactionDate);
            return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
          }).reduce(function(sum, t) {
            return sum + t.amount;
          }, 0);
        }
        if (cardsData && cardsData.length > 0) {
          cardsData.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
            outstandingAmount += card.currentBalance || 0;
          });
        }
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        };
      };
    }]);
})();