(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('CardAggregatorService', [function() {
    this.aggregateCardData = (cards) => {
      return cards.map(card => ({
        ...card,
        utilizationRate: card.creditLimit > 0 ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(1) : 0,
        availablePercentage: card.creditLimit > 0 ? ((card.availableCredit / card.creditLimit) * 100).toFixed(1) : 0
      }));
    };
  }]);
})();