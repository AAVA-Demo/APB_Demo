(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', [function() {
      this.aggregateMetrics = function(rawData) {
        if (!rawData || !rawData.cards) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date()
          };
        }
        const totalCreditLimit = rawData.cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
        const outstandingAmount = rawData.cards.reduce((sum, card) => sum + (card.currentBalance || 0), 0);
        const availableCredit = totalCreditLimit - outstandingAmount;
        return {
          monthlySpend: rawData.monthlySpend || 0,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        };
      };
    }]);
})();