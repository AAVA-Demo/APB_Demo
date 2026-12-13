(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', 'CreditCardDataService', 'UserProfileService', function($scope, CreditCardDataService, UserProfileService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.userId = 'user-123';
      vm.init = init;
      vm.selectCard = selectCard;
      vm.init();
      function init() {
        UserProfileService.getUserProfile(vm.userId)
          .then(function(profile) {
            vm.userProfile = profile;
            return CreditCardDataService.getCardsByIds(profile.cardIds);
          })
          .then(function(cards) {
            vm.cards = cards;
            if (cards.length > 0) {
              vm.selectedCard = cards[0];
            }
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      function selectCard(card) {
        vm.selectedCard = card;
      }
    }]);
})();