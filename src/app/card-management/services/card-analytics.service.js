(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardAnalyticsService', ['CardDataService', 'KPIService', '$q', function(CardDataService, KPIService, $q) {
      this.getCardAnalytics = function(cardId) {
        return $q.all({
          metrics: CardDataService.fetchCardMetrics(cardId),
          kpis: KPIService.getCardKPIs(cardId)
        })
        .then(function(results) {
          return {
            cardId: cardId,
            totalSpend: results.metrics.totalSpend || 0,
            categoryBreakdown: results.metrics.categoryBreakdown || [],
            monthlyTrend: results.metrics.monthlyTrend || [],
            comparisonMetrics: {
              avgSpend: results.kpis.avgSpend || 0,
              percentOfTotal: results.kpis.percentOfTotal || 0
            }
          };
        })
        .catch(function(error) {
          return $q.reject(error);
        });
      };
      this.compareCards = function(cardIds) {
        const promises = cardIds.map(function(id) {
          return this.getCardAnalytics(id);
        }.bind(this));
        return $q.all(promises);
      };
    }]);
})();