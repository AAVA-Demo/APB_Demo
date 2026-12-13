(function() {
  'use strict';
  angular.module('cardsModule').controller('CardManagementController', ['$scope', 'userProfileService', 'authService', function($scope, userProfileService, authService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.setSelectedCard = function(card) {
      vm.selectedCard = card;
    };
    vm.isSelected = function(card) {
      return vm.selectedCard && vm.selectedCard.id === card.id;
    };
    function loadCards() {
      authService.validateSession().then(function(session) {
        const userId = authService.getUserId();
        return userProfileService.getUserCards(userId);
      }).then(function(cards) {
        vm.cards = cards;
        if (cards.length > 0) {
          vm.selectedCard = cards[0];
        }
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadCards();
  }]);
})();