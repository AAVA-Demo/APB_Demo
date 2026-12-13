(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardManagementController', ['$scope', 'CreditCardDataFactory', 'CardSelectionService', 'CardDetailsService', function($scope, CreditCardDataFactory, CardSelectionService, CardDetailsService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.cardSelectionService = CardSelectionService;
      CreditCardDataFactory.fetchAllCards().then(cards => {
        vm.cards = cards;
        CardSelectionService.setCards(cards);
        vm.loading = false;
        if (CardSelectionService.selectedCardId) {
          vm.loadCardDetails(CardSelectionService.selectedCardId);
        }
      }).catch(err => {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
      vm.selectCard = function(cardId) {
        CardSelectionService.selectCard(cardId);
        vm.loadCardDetails(cardId);
      };
      vm.loadCardDetails = function(cardId) {
        CardDetailsService.getCardDetails(cardId).then(card => {
          vm.selectedCard = card;
        }).catch(err => {
          vm.error = 'Failed to load card details';
        });
      };
      vm.isSelected = function(cardId) {
        return CardSelectionService.selectedCardId === cardId;
      };
    }]);
})();