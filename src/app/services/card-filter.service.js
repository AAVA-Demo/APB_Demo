(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardFilterService', CardFilterService);
  CardFilterService.$inject = [];
  function CardFilterService() {
    this.applyFilter = function(cards, filters) {
      if (!cards || !cards.length) return [];
      return cards.filter(function(card) {
        var matchIssuer = !filters.issuer || card.issuer === filters.issuer;
        var matchType = !filters.cardType || card.cardType === filters.cardType;
        var matchStatus = !filters.status || card.status === filters.status;
        return matchIssuer && matchType && matchStatus;
      });
    };
  }
})();