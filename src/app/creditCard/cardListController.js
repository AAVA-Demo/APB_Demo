(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardListController', ['cardManagementService', '$scope', '$location', function(cardManagementService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      function loadCards() {
        vm.loading = true;
        cardManagementService.getUserCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      }
      loadCards();
      vm.selectCard = function(card) {
        var index = vm.selectedCards.indexOf(card.cardId);
        if (index === -1) {
          if (vm.selectedCards.length < 5) {
            vm.selectedCards.push(card.cardId);
          }
        } else {
          vm.selectedCards.splice(index, 1);
        }
      };
      vm.isSelected = function(card) {
        return vm.selectedCards.indexOf(card.cardId) !== -1;
      };
      vm.compareSelected = function() {
        if (vm.selectedCards.length >= 2) {
          $location.path('/cards/comparison').search({ cards: vm.selectedCards.join(',') });
        }
      };
      vm.viewSpendAnalysis = function(cardId) {
        $location.path('/cards/spend-analysis').search({ cardId: cardId });
      };
      vm.getFilteredCards = function() {
        if (!vm.filterText) return vm.cards;
        var filter = vm.filterText.toLowerCase();
        return vm.cards.filter(function(card) {
          return card.cardType.toLowerCase().indexOf(filter) !== -1 ||
                 card.issuer.toLowerCase().indexOf(filter) !== -1 ||
                 card.cardNumber.indexOf(filter) !== -1;
        });
      };
    }]);
})();