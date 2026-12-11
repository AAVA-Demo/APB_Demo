(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('kpiCalculationFactory', [function() {
      return {
        calculateKPIs: (cardData) => {
          let monthlySpend = 0;
          let totalCreditLimit = 0;
          let availableCredit = 0;
          let outstandingAmount = 0;
          cardData.forEach(card => {
            monthlySpend += card.monthlySpend || 0;
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
            outstandingAmount += card.outstandingAmount || 0;
          });
          return {
            userId: 'current-user',
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            cardCount: cardData.length,
            lastRefreshed: new Date()
          };
        }
      };
    }]);
})();