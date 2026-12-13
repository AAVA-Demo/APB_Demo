(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', 'CreditCardDataService', 'UserProfileService', CardManagementController]);
  function CardManagementController($scope, CreditCardDataService, UserProfileService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCard = null;
    vm.filterText = '';
    vm.selectCard = selectCard;
    vm.clearSelection = clearSelection;
    vm.$onInit = function() {
      loadCards();
    };
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      UserProfileService.getUserProfile()
        .then(function(profile) {
          return CreditCardDataService.getCards(profile.linkedCardIds);
        })
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }
    function selectCard(card) {
      vm.selectedCard = card;
    }
    function clearSelection() {
      vm.selectedCard = null;
    }
    vm.getFilteredCards = function() {
      if (!vm.filterText) return vm.cards;
      var filter = vm.filterText.toLowerCase();
      return vm.cards.filter(function(card) {
        return card.cardNumber.toLowerCase().includes(filter) || 
               card.cardType.toLowerCase().includes(filter);
      });
    };
  }
})();