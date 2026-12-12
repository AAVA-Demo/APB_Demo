(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardListController', ['CardManagementService', 'CardAggregationFactory', 'CardAnalyticsService', function(CardManagementService, CardAggregationFactory, CardAnalyticsService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparisonData = null;
    vm.loading = true;
    CardAggregationFactory.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load cards';
      vm.loading = false;
    });
    vm.selectCard = function(card) {
      var idx = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card);
      }
    };
    vm.compareCards = function() {
      if (vm.selectedCards.length < 2) return;
      var cardIds = vm.selectedCards.map(function(c) { return c.cardId; });
      CardAnalyticsService.compareCards(cardIds).then(function(data) {
        vm.comparisonData = data;
      });
    };
  }]);
})();