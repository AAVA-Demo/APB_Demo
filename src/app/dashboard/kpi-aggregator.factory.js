(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('KPIAggregatorFactory', [function() {
      return {
        aggregateKPIs: function(cardData) {
          if (!cardData || cardData.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: 0,
              lastRefreshed: new Date()
            };
          }
          var totalMonthlySpend = cardData.reduce(function(sum, card) {
            return sum + (card.currentMonthSpend || 0);
          }, 0);
          var totalCreditLimit = cardData.reduce(function(sum, card) {
            return sum + (card.creditLimit || 0);
          }, 0);
          var totalAvailableCredit = cardData.reduce(function(sum, card) {
            return sum + (card.availableCredit || 0);
          }, 0);
          var totalOutstandingAmount = cardData.reduce(function(sum, card) {
            return sum + (card.outstandingAmount || 0);
          }, 0);
          return {
            totalMonthlySpend: totalMonthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstandingAmount: totalOutstandingAmount,
            cardCount: cardData.length,
            lastRefreshed: new Date()
          };
        }
      };
    }]);
})();