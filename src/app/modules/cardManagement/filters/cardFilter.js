(function() {
  'use strict';
  angular.module('cardManagementModule')
    .filter('cardFilter', [function() {
      return function(cards, criteria) {
        if (!criteria || (!criteria.cardType && !criteria.status)) {
          return cards;
        }
        return cards.filter(function(card) {
          var typeMatch = !criteria.cardType || card.cardType === criteria.cardType;
          var statusMatch = !criteria.status || card.status === criteria.status;
          return typeMatch && statusMatch;
        });
      };
    }]);
})();