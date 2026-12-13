(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', [function() {
      var self = this;
      self.getCardSpendSummary = function(cardId) {
        var mockCategories = [
          { category: 'Food & Dining', amount: Math.random() * 500 + 100 },
          { category: 'Fuel', amount: Math.random() * 300 + 50 },
          { category: 'Shopping', amount: Math.random() * 800 + 200 }
        ];
        var totalSpend = mockCategories.reduce(function(sum, cat) { return sum + cat.amount; }, 0);
        return {
          cardId: cardId,
          totalSpend: totalSpend,
          monthlySpend: totalSpend,
          categoryBreakdown: mockCategories
        };
      };
    }]);
})();