(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('KPIAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    this.getKPIs = function() {
      return CreditCardDataFactory.fetchCards().then(function(response) {
        const cards = response.data;
        const kpis = {
          monthlySpend: cards.reduce(function(sum, card) { return sum + card.monthlySpend; }, 0),
          totalCreditLimit: cards.reduce(function(sum, card) { return sum + card.totalLimit; }, 0),
          availableCredit: cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0),
          outstandingAmount: cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0),
          utilizationRate: 0,
          lastUpdated: new Date()
        };
        if (kpis.totalCreditLimit > 0) {
          kpis.utilizationRate = ((kpis.outstandingAmount / kpis.totalCreditLimit) * 100).toFixed(2);
        }
        return kpis;
      });
    };
  }]);
})();