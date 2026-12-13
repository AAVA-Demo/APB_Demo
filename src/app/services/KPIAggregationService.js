(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPIAggregationService', [function() {
    return {
      calculateKPIs: function(cards) {
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        var monthlySpend = 0;
        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          availableCredit += card.availableCredit || 0;
          outstandingAmount += card.outstandingAmount || 0;
          monthlySpend += card.monthlySpend || 0;
        });
        return new KPI({
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount
        });
      }
    };
  }]);
})();