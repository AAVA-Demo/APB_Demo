(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('cardFilter', [function() {
      return function(cards, filterCriteria) {
        if (!filterCriteria || !filterCriteria.type) {
          return cards;
        }
        var filtered = [];
        angular.forEach(cards, function(card) {
          if (filterCriteria.type === 'all' || card.cardType === filterCriteria.type) {
            if (!filterCriteria.utilizationThreshold || card.utilizationPercentage >= filterCriteria.utilizationThreshold) {
              filtered.push(card);
            }
          }
        });
        return filtered;
      };
    }]);
})();