(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('cardFilter', [function() {
      return function(cards, searchTerm) {
        if (!searchTerm) return cards;
        const term = searchTerm.toLowerCase();
        return cards.filter(function(card) {
          return (card.cardType && card.cardType.toLowerCase().indexOf(term) !== -1) ||
                 (card.cardNumber && card.cardNumber.toLowerCase().indexOf(term) !== -1) ||
                 (card.status && card.status.toLowerCase().indexOf(term) !== -1) ||
                 (card.cardHolderName && card.cardHolderName.toLowerCase().indexOf(term) !== -1);
        });
      };
    }]);
})();