(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('cardFilter', [function() {
      return function(cards, searchTerm, filterType) {
        if (!cards) return [];
        if (!searchTerm && !filterType) return cards;
        return cards.filter(function(card) {
          var matchesSearch = !searchTerm || 
            card.cardNumber.includes(searchTerm) || 
            card.cardType.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (card.bankName && card.bankName.toLowerCase().includes(searchTerm.toLowerCase()));
          var matchesType = !filterType || card.cardType === filterType;
          return matchesSearch && matchesType;
        });
      };
    }]);
})();