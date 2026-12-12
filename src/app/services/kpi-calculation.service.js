(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', [function() {
      var self = this;
      self.calculateKPIs = function(cards) {
        var monthlySpend = 0;
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        cards.forEach(function(card) {
          monthlySpend += card.monthlySpend || 0;
          totalCreditLimit += card.creditLimit || 0;
          availableCredit += card.availableCredit || 0;
          outstandingAmount += card.outstandingBalance || 0;
        });
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount
        };
      };
    }]);
})();