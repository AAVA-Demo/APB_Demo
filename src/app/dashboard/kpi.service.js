(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('KpiService', [function() {
      return {
        computeKpis: function(cardSummaries) {
          if (!cardSummaries || cardSummaries.length === 0) {
            return {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0};
          }
          return cardSummaries.reduce(function(acc, card) {
            acc.monthlySpend += card.currentMonthSpend || 0;
            acc.totalCreditLimit += card.creditLimit || 0;
            acc.availableCredit += card.availableCredit || 0;
            acc.outstandingAmount += card.outstandingBalance || 0;
            return acc;
          }, {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0});
        }
      };
    }]);
})();