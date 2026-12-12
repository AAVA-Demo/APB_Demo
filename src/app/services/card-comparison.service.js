(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardComparisonService', CardComparisonService);
  CardComparisonService.$inject = [];
  function CardComparisonService() {
    this.compareCards = function(selectedCards) {
      var comparison = {
        cards: selectedCards,
        comparisonMetrics: {
          creditLimit: [],
          utilization: [],
          monthlySpend: []
        }
      };
      selectedCards.forEach(function(card) {
        comparison.comparisonMetrics.creditLimit.push(card.creditLimit);
        comparison.comparisonMetrics.utilization.push(card.utilizationRate);
        comparison.comparisonMetrics.monthlySpend.push(card.monthlySpend);
      });
      return comparison;
    };
  }
})();