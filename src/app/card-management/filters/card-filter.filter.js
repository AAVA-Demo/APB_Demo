(function() {
  'use strict';
  angular.module('cardManagement').filter('cardFilter', [function() {
    return function(cards, filterCriteria) {
      if (!filterCriteria) return cards;
      var filtered = [];
      var criteria = filterCriteria.toLowerCase();
      cards.forEach(function(card) {
        if ((card.cardType && card.cardType.toLowerCase().indexOf(criteria) !== -1) ||
            (card.bankName && card.bankName.toLowerCase().indexOf(criteria) !== -1) ||
            (card.status && card.status.toLowerCase().indexOf(criteria) !== -1) ||
            (card.cardNumber && card.cardNumber.indexOf(criteria) !== -1)) {
          filtered.push(card);
        }
      });
      return filtered;
    };
  }]);
})();