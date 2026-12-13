(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', [KPICalculationService]);
  function KPICalculationService() {
    var service = this;
    service.calculateKPIs = function(cards) {
      if (!cards || cards.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          utilizationPercentage: 0,
          lastUpdated: new Date()
        };
      }
      var monthlySpend = cards.reduce(function(sum, card) { return sum + (card.monthlySpend || 0); }, 0);
      var totalCreditLimit = cards.reduce(function(sum, card) { return sum + (card.creditLimit || 0); }, 0);
      var availableCredit = cards.reduce(function(sum, card) { return sum + (card.availableCredit || 0); }, 0);
      var outstandingAmount = cards.reduce(function(sum, card) { return sum + (card.outstandingAmount || 0); }, 0);
      var utilizationPercentage = totalCreditLimit > 0 ? (outstandingAmount / totalCreditLimit * 100) : 0;
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: outstandingAmount,
        utilizationPercentage: utilizationPercentage,
        lastUpdated: new Date()
      };
    };
  }
})();