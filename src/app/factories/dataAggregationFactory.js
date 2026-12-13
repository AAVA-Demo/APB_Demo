(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('DataAggregationFactory', ['CreditCardService', '$q', function(CreditCardService, $q) {
      var factory = {};
      factory.aggregateKPIs = function(cardSummaries) {
        if (!cardSummaries || cardSummaries.length === 0) {
          return {
            userId: null,
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            creditUtilization: 0,
            cardCount: 0,
            lastUpdated: new Date()
          };
        }
        var totalMonthlySpend = cardSummaries.reduce(function(sum, card) { return sum + card.monthlySpend; }, 0);
        var totalCreditLimit = cardSummaries.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        var totalAvailableCredit = cardSummaries.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        var totalOutstanding = cardSummaries.reduce(function(sum, card) { return sum + card.outstandingBalance; }, 0);
        var creditUtilization = totalCreditLimit > 0 ? (totalOutstanding / totalCreditLimit * 100) : 0;
        return {
          userId: 'user123',
          monthlySpend: totalMonthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: totalAvailableCredit,
          outstandingAmount: totalOutstanding,
          creditUtilization: creditUtilization,
          cardCount: cardSummaries.length,
          lastUpdated: new Date()
        };
      };
      return factory;
    }]);
})();