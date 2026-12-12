(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardFilterService', [CardFilterService]);
  function CardFilterService() {
    var self = this;
    self.filterByStatus = function(cards, status) {
      if (!status || status === 'all') {
        return cards;
      }
      return cards.filter(function(card) {
        return card.status === status;
      });
    };
    self.filterByCardType = function(cards, cardType) {
      if (!cardType) {
        return cards;
      }
      return cards.filter(function(card) {
        return card.cardType === cardType;
      });
    };
    self.filterByUsageThreshold = function(cards, threshold) {
      return cards.filter(function(card) {
        var usagePercent = (card.outstandingAmount / card.creditLimit) * 100;
        return usagePercent >= threshold;
      });
    };
  }
})();