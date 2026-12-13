(function() {
  'use strict';
  angular.module('creditCard.cardManagement').filter('cardFilter', [function() {
    return function(cards, searchText) {
      if (!searchText) return cards;
      var filtered = [];
      var lowerSearch = searchText.toLowerCase();
      cards.forEach(function(card) {
        if (card.cardName.toLowerCase().indexOf(lowerSearch) !== -1 ||
            card.cardType.toLowerCase().indexOf(lowerSearch) !== -1 ||
            card.cardNumber.indexOf(searchText) !== -1) {
          filtered.push(card);
        }
      });
      return filtered;
    };
  }]);
})();