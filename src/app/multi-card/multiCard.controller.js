(function() {
  'use strict';
  angular.module('multiCardManagement').controller('MultiCardController', ['$scope', 'MultiCardService', 'UserProfileService', function($scope, MultiCardService, UserProfileService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    UserProfileService.getProfile().then(function(profile) {
      return MultiCardService.getAllCards().then(function(cards) {
        vm.cards = cards.filter(c => profile.ownedCardIds.includes(c.cardId));
        if (vm.cards.length > 0) vm.selectedCard = vm.cards[0];
        vm.loading = false;
      });
    });
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
  }]);
})();