(function() {
  'use strict';
  angular.module('creditCardApp.cards').controller('CardPortfolioController', ['CardDetailsService', 'CardSelectionService', '$scope', function(CardDetailsService, CardSelectionService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      CardDetailsService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        if (cards.length > 0) {
          vm.selectCard(cards[0].cardId);
        }
      }).catch(function(err) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      CardSelectionService.setActiveCard(cardId);
      CardDetailsService.getCardDetails(cardId).then(function(card) {
        vm.selectedCard = card;
        vm.cards.forEach(function(c) {
          c.isActive = c.cardId === cardId;
        });
      });
    };
    $scope.$on('cardSelected', function(event, cardId) {
      vm.selectCard(cardId);
    });
    vm.init();
  }]);
})();