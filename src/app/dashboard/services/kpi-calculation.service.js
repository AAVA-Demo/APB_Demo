(function() {
  'use strict';
  angular.module('app.dashboard').service('KPICalculationService', [function() {
    var self = this;
    self.calculateAggregatedKPIs = function(cards) {
      var totalMonthlySpend = 0;
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstandingAmount = 0;
      angular.forEach(cards, function(card) {
        totalMonthlySpend += card.monthlySpend || 0;
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstandingAmount += card.outstandingAmount || 0;
      });
      return {
        totalMonthlySpend: totalMonthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstandingAmount: totalOutstandingAmount,
        lastUpdated: new Date()
      };
    };
  }]);
})();