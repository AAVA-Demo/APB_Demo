(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CardRepositoryFactory', 'UserProfileService', '$scope'];
  function CardManagementController(CardRepositoryFactory, UserProfileService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.errorMessage = '';
    vm.loading = true;
    vm.selectCard = selectCard;
    activate();
    function activate() {
      UserProfileService.getUserProfile().then(function(profile) {
        const linkedCardIds = profile.linkedCardIds || [];
        return CardRepositoryFactory.getCardsByIds(linkedCardIds);
      }).then(function(cards) {
        vm.cards = cards;
        if (cards.length > 0) {
          vm.selectedCard = cards[0];
        }
        vm.loading = false;
      }).catch(function(error) {
        vm.errorMessage = error;
        vm.loading = false;
      });
    }
    function selectCard(card) {
      vm.selectedCard = card;
    }
  }
})();