(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', 'userProfileService', 'cardService', function($scope, userProfileService, cardService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        $scope.selectedCard = card;
      };
      vm.init = function() {
        userProfileService.getUserProfile().then(function(profile) {
          return cardService.getCardsByIds(profile.cardIds);
        }).then(function(cards) {
          vm.cards = cards;
          $scope.cards = cards;
          if (cards.length > 0) {
            vm.selectCard(cards[0]);
          }
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card information. Please try again.';
          vm.loading = false;
          console.error('Card management error:', error);
        });
      };
      vm.init();
    }]);
})();