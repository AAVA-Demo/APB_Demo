(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPIAggregatorFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return [];
          }
          const totalMonthlySpend = cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0);
          const totalCreditLimit = cards.reduce((sum, card) => sum + (card.totalCreditLimit || 0), 0);
          const totalAvailableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
          const totalOutstanding = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);

          return [
            { label: 'Monthly Spend', value: totalMonthlySpend, unit: 'INR', icon: 'glyphicon-shopping-cart', trend: 'up' },
            { label: 'Total Credit Limit', value: totalCreditLimit, unit: 'INR', icon: 'glyphicon-credit-card', trend: 'neutral' },
            { label: 'Available Credit', value: totalAvailableCredit, unit: 'INR', icon: 'glyphicon-ok-circle', trend: 'neutral' },
            { label: 'Outstanding Amount', value: totalOutstanding, unit: 'INR', icon: 'glyphicon-exclamation-sign', trend: 'down' }
          ];
        }
      };
    }]);
})();