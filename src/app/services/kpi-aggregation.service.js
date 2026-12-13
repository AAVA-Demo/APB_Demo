(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', [function() {
    var self = this;
    self.aggregateKPIs = function(cards) {
      var totalCreditLimit = 0, totalAvailableCredit = 0, totalOutstanding = 0, monthlySpend = 0;
      angular.forEach(cards, function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstanding += card.outstandingAmount || 0;
        monthlySpend += card.currentMonthSpend || 0;
      });
      return {
        userId: 'user123',
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: totalAvailableCredit,
        outstandingAmount: totalOutstanding,
        cards: cards,
        lastUpdated: new Date()
      };
    };
  }]);
})();