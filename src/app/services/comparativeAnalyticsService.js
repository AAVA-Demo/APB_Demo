(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ComparativeAnalyticsService', ['TrendAnalysisService', '$q', function(TrendAnalysisService, $q) {
      this.getCardComparison = function(cardIds) {
        const promises = cardIds.map(id => TrendAnalysisService.getCardSpendSummary(id));
        return $q.all(promises).then(function(summaries) {
          return summaries.sort((a, b) => b.currentMonthSpend - a.currentMonthSpend);
        });
      };
    }]);
})();