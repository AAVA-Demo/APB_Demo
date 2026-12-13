(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('KPICalculationFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          var totalCreditLimit = 0;
          var totalAvailableCredit = 0;
          var totalOutstandingAmount = 0;
          var monthlySpend = 0;
          angular.forEach(cards, function(card) {
            totalCreditLimit += card.creditLimit;
            totalAvailableCredit += card.availableCredit;
            totalOutstandingAmount += card.outstandingAmount;
            monthlySpend += card.currentBalance;
          });
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstandingAmount: totalOutstandingAmount,
            cardCount: cards.length
          };
        }
      };
    }]);
})();