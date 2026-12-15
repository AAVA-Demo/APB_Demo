(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregator', [function() {
    var self = this;
    self.aggregateKPIs = function(cards) {
      if (!cards || cards.length === 0) {
        return { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0, cardCount: 0, lastUpdated: new Date() };
      }
      var kpi = {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstandingAmount: 0,
        cardCount: cards.length,
        lastUpdated: new Date()
      };
      cards.forEach(function(card) {
        kpi.totalMonthlySpend += card.monthlySpend || 0;
        kpi.totalCreditLimit += card.creditLimit || 0;
        kpi.totalAvailableCredit += card.availableCredit || 0;
        kpi.totalOutstandingAmount += card.outstandingAmount || 0;
      });
      return kpi;
    };
  }]);
})();