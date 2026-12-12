(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', [function() {
      this.analyzeCardSpending = function(cards) {
        if (!cards || !cards.length) {
          return [];
        }
        const totalSpend = cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0);
        return cards.map(card => {
          const monthlySpend = card.monthlySpend || 0;
          return Object.assign({}, card, {
            spendPercentage: totalSpend > 0 ? ((monthlySpend / totalSpend) * 100).toFixed(2) : 0,
            categoryBreakdown: card.categoryBreakdown || []
          });
        });
      };
    }]);
})();