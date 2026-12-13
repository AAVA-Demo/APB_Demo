(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', '$rootScope', '$location', '$q', 'UserProfileService', 'CreditCardService', 'TransactionService', function($scope, $rootScope, $location, $q, UserProfileService, CreditCardService, TransactionService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCards = [];
      vm.filterText = '';
      vm.sortBy = 'cardName';
      vm.sortReverse = false;
      const loadCards = () => {
        UserProfileService.getUserCardAssociations($rootScope.userId)
          .then(associations => {
            return CreditCardService.getCardDetails(associations.cardIds);
          })
          .then(cards => {
            const spendPromises = cards.map(card => 
              TransactionService.getCardSpendSummary(card.cardId)
                .then(spend => {
                  card.spendSummary = spend;
                  return card;
                })
            );
            return $q.all(spendPromises);
          })
          .then(cardsWithSpend => {
            vm.cards = cardsWithSpend;
            vm.loading = false;
          })
          .catch(err => {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
            console.error(err);
          });
      };
      loadCards();
      vm.toggleCardSelection = (card) => {
        const idx = vm.selectedCards.indexOf(card.cardId);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          vm.selectedCards.push(card.cardId);
        }
      };
      vm.isCardSelected = (cardId) => {
        return vm.selectedCards.indexOf(cardId) > -1;
      };
      vm.compareCards = () => {
        if (vm.selectedCards.length >= 2) {
          $location.path('/cards/comparison').search({ cardIds: vm.selectedCards.join(',') });
        }
      };
      vm.setSortBy = (field) => {
        if (vm.sortBy === field) {
          vm.sortReverse = !vm.sortReverse;
        } else {
          vm.sortBy = field;
          vm.sortReverse = false;
        }
      };
      vm.formatCurrency = (amount) => {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
    }]);
})();