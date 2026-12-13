(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CardSelectionService', 'CardDetailsService', 'CreditCardDataFactory', '$scope'];
  function CardManagementController(CardSelectionService, CardDetailsService, CreditCardDataFactory, $scope) {
    var vm = this;
    vm.cardManagementViewModel = {
      cards: [],
      selectedCard: null,
      selectedCardSpending: null,
      isLoading: false
    };
    vm.onCardSelect = onCardSelect;
    vm.isCardSelected = isCardSelected;
    activate();
    function activate() {
      vm.cardManagementViewModel.isLoading = true;
      CreditCardDataFactory.getAllCards('user123').then(function(cards) {
        vm.cardManagementViewModel.cards = CardDetailsService.enrichCardData(cards);
        vm.cardManagementViewModel.isLoading = false;
      }).catch(function(error) {
        vm.cardManagementViewModel.isLoading = false;
        console.error('Error loading cards:', error);
      });
      $scope.$on('cardSelected', function(event, cardId) {
        loadCardDetails(cardId);
      });
    }
    function onCardSelect(cardId) {
      CardSelectionService.selectCard(cardId);
    }
    function isCardSelected(cardId) {
      return CardSelectionService.getSelectedCardId() === cardId;
    }
    function loadCardDetails(cardId) {
      vm.cardManagementViewModel.selectedCard = vm.cardManagementViewModel.cards.find(function(c) { return c.cardId === cardId; });
      CardDetailsService.getCardSpending(cardId).then(function(spending) {
        vm.cardManagementViewModel.selectedCardSpending = spending;
      });
    }
  }
})();