(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAnalyticsService', [function() {
      var self = this;
      self.calculateMetrics = function(cards) {
        return cards.map(function(card) {
          var enriched = angular.copy(card);
          enriched.utilizationPercent = card.creditLimit > 0 ? Math.round((card.outstandingBalance / card.creditLimit) * 100) : 0;
          enriched.spendTrend = card.monthlySpend > 1500 ? 'High' : card.monthlySpend > 800 ? 'Medium' : 'Low';
          return enriched;
        });
      };
      self.getCardSpendingPattern = function(cardId, transactions) {
        var pattern = {
          cardId: cardId,
          dailyAverage: 0,
          weeklyTrend: [],
          topCategories: []
        };
        return pattern;
      };
    }]);
})();