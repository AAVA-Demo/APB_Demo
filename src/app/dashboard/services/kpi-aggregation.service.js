(function() {
  'use strict';
  angular.module('dashboardModule').service('KPIAggregationService', [function() {
    var self = this;
    self.calculateKPIs = function(creditCards) {
      if (!creditCards || creditCards.length === 0) {
        return { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0 };
      }
      return creditCards.reduce(function(acc, card) {
        acc.totalMonthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.totalAvailableCredit += card.availableCredit || 0;
        acc.totalOutstandingAmount += card.outstandingAmount || 0;
        return acc;
      }, { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0 });
    };
  }]);
})();