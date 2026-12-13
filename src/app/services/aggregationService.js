(function() {
  'use strict';
  angular.module('creditCardApp').service('aggregationService', [function() {
    var self = this;
    self.calculateKPIs = function(cardDataArray) {
      if (!cardDataArray || cardDataArray.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
      }
      var kpis = cardDataArray.reduce(function(acc, card) {
        acc.monthlySpend += card.currentMonthSpend || 0;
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
      kpis.lastUpdated = new Date();
      return kpis;
    };
  }]);
})();