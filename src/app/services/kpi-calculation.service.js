(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPICalculationService', [KPICalculationService]);
  function KPICalculationService() {
    var service = {
      computeKPIs: computeKPIs
    };
    return service;
    function computeKPIs(cards) {
      if (!cards || cards.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          cardCount: 0,
          lastRefreshed: new Date()
        };
      }
      var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
      var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
      var totalOutstandingAmount = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
      var monthlySpend = cards.reduce(function(sum, card) { return sum + card.currentBalance; }, 0);
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstandingAmount: totalOutstandingAmount,
        cardCount: cards.length,
        lastRefreshed: new Date()
      };
    }
  }
})();