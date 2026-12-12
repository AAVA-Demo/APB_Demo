(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardManagementController', ['$scope', '$location', 'CreditCardService', 'UserProfileService', function($scope, $location, CreditCardService, UserProfileService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCard = null;
    vm.filterText = '';
    vm.sortBy = 'cardName';
    vm.selectCard = selectCard;
    vm.compareCards = compareCards;
    vm.getFilteredCards = getFilteredCards;
    function init() {
      UserProfileService.getUserCards().then(userProfile => {
        return CreditCardService.getCardDetails(userProfile.cards);
      }).then(cards => {
        vm.cards = cards;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    function selectCard(card) {
      vm.selectedCard = card;
      CreditCardService.getCardSpendAnalysis(card.cardId).then(analysis => {
        vm.selectedCard.analysis = analysis;
      });
    }
    function compareCards() {
      $location.path('/cards/comparison');
    }
    function getFilteredCards() {
      if (!vm.filterText) return vm.cards;
      return vm.cards.filter(card => 
        card.cardName.toLowerCase().includes(vm.filterText.toLowerCase()) ||
        card.cardNumber.includes(vm.filterText)
      );
    }
    init();
  }]);
})();