(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['CardManagementService', 'CardSelectionFactory', '$scope', function(CardManagementService, CardSelectionFactory, $scope) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      function loadCards() {
        vm.loading = true;
        CardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if (vm.cards.length > 0 && !vm.selectedCard) {
              vm.selectCard(vm.cards[0].cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      vm.selectCard = function(cardId) {
        CardSelectionFactory.selectCard(cardId);
        vm.selectedCard = CardSelectionFactory.getSelectedCard();
        CardManagementService.getCardDetails(cardId)
          .then(function(cardDetails) {
            vm.selectedCard = cardDetails;
          })
          .catch(function(error) {
            console.error('Error loading card details:', error);
          });
      };
      vm.isSelected = function(cardId) {
        return vm.selectedCard && vm.selectedCard.cardId === cardId;
      };
      loadCards();
    }]);
})();