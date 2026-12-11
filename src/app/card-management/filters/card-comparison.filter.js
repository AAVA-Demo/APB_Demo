(function() {
  'use strict';
  angular.module('creditCardApp').filter('cardComparison', [cardComparisonFilter]);
  function cardComparisonFilter() {
    return function(cards, criteria) {
      if (!criteria) return cards;
      return cards.filter(function(card) {
        var match = true;
        if (criteria.minSpend && card.monthlySpend < criteria.minSpend) match = false;
        if (criteria.maxSpend && card.monthlySpend > criteria.maxSpend) match = false;
        if (criteria.cardType && card.cardType !== criteria.cardType) match = false;
        return match;
      });
    };
  }
})();