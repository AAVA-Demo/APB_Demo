(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardComparisonService', [function() {
      var self = this;
      self.compareCards = function(selectedCards) {
        if (!selectedCards || selectedCards.length === 0) {
          return null;
        }
        var comparison = {
          cards: selectedCards,
          comparisonMetrics: {
            creditLimit: [],
            availableCredit: [],
            monthlySpend: [],
            outstandingAmount: []
          }
        };
        selectedCards.forEach(function(card) {
          comparison.comparisonMetrics.creditLimit.push(card.creditLimit);
          comparison.comparisonMetrics.availableCredit.push(card.availableCredit);
          comparison.comparisonMetrics.monthlySpend.push(card.monthlySpend);
          comparison.comparisonMetrics.outstandingAmount.push(card.outstandingAmount);
        });
        return comparison;
      };
    }]);
})();