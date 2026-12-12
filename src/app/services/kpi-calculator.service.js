(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPICalculator', [function() {
      return {
        computeKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0, creditUtilizationRate: 0, cardCount: 0};
          }
          var totalCreditLimit = cards.reduce(function(sum, c) { return sum + (c.creditLimit || 0); }, 0);
          var totalOutstanding = cards.reduce(function(sum, c) { return sum + (c.outstandingAmount || 0); }, 0);
          return {
            totalMonthlySpend: cards.reduce(function(sum, c) { return sum + (c.monthlySpend || 0); }, 0),
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: cards.reduce(function(sum, c) { return sum + (c.availableCredit || 0); }, 0),
            totalOutstandingAmount: totalOutstanding,
            creditUtilizationRate: totalCreditLimit > 0 ? ((totalOutstanding / totalCreditLimit) * 100).toFixed(2) : 0,
            cardCount: cards.length
          };
        },
        calculateTotalCreditLimit: function(cards) {
          return cards.reduce(function(sum, c) { return sum + (c.creditLimit || 0); }, 0);
        },
        calculateTotalOutstanding: function(cards) {
          return cards.reduce(function(sum, c) { return sum + (c.outstandingAmount || 0); }, 0);
        },
        calculateUtilizationRate: function(cards) {
          var limit = this.calculateTotalCreditLimit(cards);
          var outstanding = this.calculateTotalOutstanding(cards);
          return limit > 0 ? ((outstanding / limit) * 100).toFixed(2) : 0;
        }
      };
    }]);
})();