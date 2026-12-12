(function() {
  'use strict';
  angular.module('app.dashboard').service('KpiAggregationService', [function() {
    var self = this;
    self.aggregateKpis = function(cards) {
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstandingAmount = 0;
      var monthlySpend = 0;
      cards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstandingAmount += card.outstandingAmount || 0;
        monthlySpend += card.monthlySpend || 0;
      });
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstandingAmount: totalOutstandingAmount,
        lastUpdated: new Date()
      };
    };
  }]);
})();