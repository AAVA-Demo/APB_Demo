(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalysisService', [CardAnalysisService]);
  function CardAnalysisService() {
    var vm = this;
    vm.analyzeCard = function(card) {
      var analysis = {
        cardId: card.cardId,
        spendTrend: 'stable',
        avgMonthlySpend: card.monthlySpend || 0,
        utilizationTrend: 'medium',
        efficiencyScore: 75
      };
      if (card.utilizationRate > 70) {
        analysis.utilizationTrend = 'high';
        analysis.efficiencyScore = 50;
      } else if (card.utilizationRate < 30) {
        analysis.utilizationTrend = 'low';
        analysis.efficiencyScore = 90;
      }
      return analysis;
    };
  }
})();