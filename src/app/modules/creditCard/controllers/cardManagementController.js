(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardManagementController', ['$scope', '$location', 'CardService', 'CardSelectionFactory', function($scope, $location, CardService, CardSelectionFactory) {
      const vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.comparisonMode = false;

      function loadCards() {
        vm.loading = true;
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            vm.error = null;
            const savedSelection = CardSelectionFactory.getSelectedCards();
            if (savedSelection && savedSelection.length > 0) {
              vm.selectedCards = savedSelection;
            }
          })
          .catch(function(err) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }

      vm.selectCard = function(card) {
        const index = vm.selectedCards.findIndex(c => c.cardId === card.cardId);
        if (index === -1) {
          vm.selectedCards.push(card);
        } else {
          vm.selectedCards.splice(index, 1);
        }
        CardSelectionFactory.setSelectedCards(vm.selectedCards);
      };

      vm.isCardSelected = function(card) {
        return vm.selectedCards.some(c => c.cardId === card.cardId);
      };

      vm.compareCards = function() {
        if (vm.selectedCards.length > 0) {
          vm.comparisonMode = true;
          $location.path('/cards/compare');
        }
      };

      vm.viewAllCards = function() {
        vm.comparisonMode = false;
        $location.path('/cards');
      };

      loadCards();

      if ($location.path() === '/cards/compare') {
        vm.comparisonMode = true;
      }
    }]);
})();