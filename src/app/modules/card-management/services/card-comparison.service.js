(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').service('CardComparisonService', ['$filter', function($filter) {
    this.compareCards = function(cards, selectedIds) {
      var selectedCards = cards.filter(function(c) { return selectedIds.indexOf(c.id) > -1; });
      return selectedCards.map(function(card, idx) {
        var utilization = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
        return {
          cardId: card.id,
          utilizationPercentage: parseFloat(utilization),
          spendRank: idx + 1,
          availableCreditRank: idx + 1
        };
      });
    };
  }]);
})();