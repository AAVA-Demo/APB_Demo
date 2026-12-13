(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardManagementController', ['$scope', '$location', 'CreditCardDataFactory', 'UserProfileService', function($scope, $location, CreditCardDataFactory, UserProfileService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.sortBy = 'cardType';
      vm.searchQuery = '';
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getUserCards()
          .then(cardIds => {
            if (cardIds && cardIds.length > 0) {
              return CreditCardDataFactory.fetchMultipleCards(cardIds);
            } else {
              return CreditCardDataFactory.fetchAllCards();
            }
          })
          .then(cards => {
            vm.cards = cards;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(error => {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
            console.error('Card management load error:', error);
            $scope.$apply();
          });
      };
      vm.toggleCardSelection = function(card) {
        const index = vm.selectedCards.findIndex(c => c.cardId === card.cardId);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.some(c => c.cardId === card.cardId);
      };
      vm.compareSelectedCards = function() {
        if (vm.selectedCards.length < 2) {
          alert('Please select at least 2 cards to compare');
          return;
        }
        $location.path('/card-comparison').search({ cardIds: vm.selectedCards.map(c => c.cardId).join(',') });
      };
      vm.loadCards();
    }]);
})();