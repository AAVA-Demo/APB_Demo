(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('KpiCalculator', [function() {
      return {
        calculateAggregatedKpis: function(cards) {
          if (!cards || !cards.length) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              creditUtilizationPercentage: 0
            };
          }
          var totalMonthlySpend = 0;
          var totalCreditLimit = 0;
          var totalAvailableCredit = 0;
          var totalOutstanding = 0;
          cards.forEach(function(card) {
            totalMonthlySpend += card.monthlySpend || 0;
            totalCreditLimit += card.creditLimit || 0;
            totalAvailableCredit += card.availableCredit || 0;
            totalOutstanding += card.outstandingAmount || 0;
          });
          var creditUtilizationPercentage = totalCreditLimit > 0 ? ((totalCreditLimit - totalAvailableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
          return {
            totalMonthlySpend: totalMonthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            creditUtilizationPercentage: parseFloat(creditUtilizationPercentage)
          };
        }
      };
    }]);
})();