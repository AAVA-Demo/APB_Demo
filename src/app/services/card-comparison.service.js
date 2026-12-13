(function() {
  'use strict';
  angular.module('creditCardApp').service('CardComparisonService', [function() {
    var self = this;
    self.enrichWithMetrics = function(cards) {
      return cards.map(function(card) {
        card.utilizationRate = card.creditLimit > 0 ? ((card.currentBalance / card.creditLimit) * 100).toFixed(2) : 0;
        return card;
      });
    };
    self.generateComparison = function(selectedCards) {
      return selectedCards.map(function(card, index) {
        return {
          cardId: card.cardId,
          cardNumber: card.cardNumber,
          monthlySpend: card.monthlySpend || 0,
          utilizationRate: card.utilizationRate,
          availableCredit: card.availableCredit,
          rank: index + 1
        };
      });
    };
  }]);
})();