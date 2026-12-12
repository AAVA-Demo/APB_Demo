(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('cardManagementController', ['$scope', 'cardManagementService', 'userProfileService', function($scope, cardManagementService, userProfileService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardSpend = null;
      vm.loading = true;
      vm.error = null;
      vm.showModal = false;
      function loadUserCards() {
        vm.loading = true;
        userProfileService.getUserProfile().then(function(profile) {
          vm.userProfile = profile;
          return cardManagementService.fetchUserCards();
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card load error:', error);
        });
      }
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.showModal = true;
        cardManagementService.fetchCardTransactions(card.cardId).then(function(spendData) {
          vm.selectedCardSpend = spendData;
        }).catch(function(error) {
          console.error('Failed to load card transactions:', error);
        });
      };
      vm.closeModal = function() {
        vm.showModal = false;
        vm.selectedCard = null;
        vm.selectedCardSpend = null;
      };
      loadUserCards();
    }]);
})();