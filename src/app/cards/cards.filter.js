(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .filter('cardFilter', [function() {
      return function(cards, filterCriteria) {
        if (!filterCriteria || filterCriteria.trim() === '') {
          return cards;
        }
        var lowerCriteria = filterCriteria.toLowerCase();
        return cards.filter(function(card) {
          return (card.cardNumber && card.cardNumber.toLowerCase().indexOf(lowerCriteria) > -1) ||
                 (card.cardType && card.cardType.toLowerCase().indexOf(lowerCriteria) > -1) ||
                 (card.status && card.status.toLowerCase().indexOf(lowerCriteria) > -1) ||
                 (card.issuer && card.issuer.toLowerCase().indexOf(lowerCriteria) > -1);
        });
      };
    }]);
})();