(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardComparisonService', ['CardComparisonModel', function(CardComparisonModel) {
      var self = this;
      self.compareCards = function(selectedCards) {
        var comparison = new CardComparisonModel.CardComparison();
        comparison.cards = selectedCards;
        var spendMetric = new CardComparisonModel.ComparisonMetric();
        spendMetric.metricName = 'Monthly Spend';
        spendMetric.cardValues = {};
        var utilizationMetric = new CardComparisonModel.ComparisonMetric();
        utilizationMetric.metricName = 'Utilization Rate';
        utilizationMetric.cardValues = {};
        var outstandingMetric = new CardComparisonModel.ComparisonMetric();
        outstandingMetric.metricName = 'Outstanding Balance';
        outstandingMetric.cardValues = {};
        angular.forEach(selectedCards, function(card) {
          spendMetric.cardValues[card.cardId] = card.monthlySpend;
          utilizationMetric.cardValues[card.cardId] = card.utilizationRate;
          outstandingMetric.cardValues[card.cardId] = card.outstandingAmount;
        });
        comparison.comparisonMetrics = [spendMetric, utilizationMetric, outstandingMetric];
        return comparison;
      };
    }]);
})();