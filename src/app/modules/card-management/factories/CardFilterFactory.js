(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardFilterFactory', [function() {
      return {
        filterByIssuer: function(cards, issuer) {
          if (!issuer || issuer === 'All') {
            return cards;
          }
          return cards.filter(function(card) {
            return card.issuer === issuer;
          });
        },
        filterByCardType: function(cards, cardType) {
          if (!cardType || cardType === 'All') {
            return cards;
          }
          return cards.filter(function(card) {
            return card.cardType === cardType;
          });
        },
        sortByBalance: function(cards, ascending) {
          return cards.sort(function(a, b) {
            return ascending ? a.currentBalance - b.currentBalance : b.currentBalance - a.currentBalance;
          });
        },
        getUniqueIssuers: function(cards) {
          var issuers = cards.map(function(card) { return card.issuer; });
          return ['All'].concat(issuers.filter(function(v, i, a) { return a.indexOf(v) === i; }));
        },
        getUniqueCardTypes: function(cards) {
          var types = cards.map(function(card) { return card.cardType; });
          return ['All'].concat(types.filter(function(v, i, a) { return a.indexOf(v) === i; }));
        }
      };
    }]);
})();