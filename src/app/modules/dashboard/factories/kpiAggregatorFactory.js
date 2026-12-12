(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('kpiAggregatorFactory', [function() {
      return {
        calculateKPIs: function(cardData, monthlySpend) {
          const totalCreditLimit = cardData.reduce(function(sum, card) {
            return sum + card.creditLimit;
          }, 0);
          const totalAvailableCredit = cardData.reduce(function(sum, card) {
            return sum + card.availableCredit;
          }, 0);
          const totalOutstanding = cardData.reduce(function(sum, card) {
            return sum + card.outstandingAmount;
          }, 0);
          const utilizationPercentage = totalCreditLimit > 0 ? ((totalCreditLimit - totalAvailableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            utilizationPercentage: utilizationPercentage
          };
        }
      };
    }]);
})();