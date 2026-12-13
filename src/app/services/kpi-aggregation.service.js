(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$q', function($q) {
      const self = this;
      self.calculateKPIs = function(cards) {
        if (!cards || cards.length === 0) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            utilizationPercentage: 0,
            cardCount: 0,
            lastUpdated: new Date()
          };
        }
        const kpis = cards.reduce(function(acc, card) {
          acc.monthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.availableCredit += card.availableCredit || 0;
          acc.outstandingAmount += card.outstandingAmount || 0;
          return acc;
        }, {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        });
        kpis.utilizationPercentage = kpis.totalCreditLimit > 0 ? (kpis.outstandingAmount / kpis.totalCreditLimit) * 100 : 0;
        kpis.cardCount = cards.length;
        kpis.lastUpdated = new Date();
        return kpis;
      };
    }]);
})();