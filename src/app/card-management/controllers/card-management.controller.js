(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['CardRepositoryService', 'TransactionService', 'CardComparisonFactory', 'UserProfileService', 'CardRefreshService', '$scope', function(CardRepositoryService, TransactionService, CardComparisonFactory, UserProfileService, CardRefreshService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.comparisonMode = false;
      vm.selectedCardsForComparison = [];
      vm.comparisonResult = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = selectCard;
      vm.toggleComparisonMode = toggleComparisonMode;
      vm.toggleCardSelection = toggleCardSelection;
      vm.compareCards = compareCards;
      init();
      function init() {
        loadCards();
        CardRefreshService.startRefresh(function() {
          loadCards();
        });
        $scope.$on('$destroy', function() {
          CardRefreshService.stopRefresh();
        });
      }
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getUserCards()
          .then(function(cardIds) {
            const promises = cardIds.map(function(cardId) {
              return CardRepositoryService.getCardDetails(cardId)
                .then(function(cardDetails) {
                  return TransactionService.getCardUsageStats(cardId)
                    .then(function(usageStats) {
                      return angular.extend({}, cardDetails, usageStats);
                    });
                });
            });
            return Promise.all(promises);
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if (cards.length > 0 && !vm.selectedCard) {
              vm.selectedCard = cards[0];
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load card data. Please try again.';
            vm.loading = false;
          });
      }
      function selectCard(card) {
        vm.selectedCard = card;
      }
      function toggleComparisonMode() {
        vm.comparisonMode = !vm.comparisonMode;
        if (!vm.comparisonMode) {
          vm.selectedCardsForComparison = [];
          vm.comparisonResult = null;
        }
      }
      function toggleCardSelection(card) {
        const index = vm.selectedCardsForComparison.indexOf(card);
        if (index > -1) {
          vm.selectedCardsForComparison.splice(index, 1);
        } else {
          vm.selectedCardsForComparison.push(card);
        }
      }
      function compareCards() {
        if (vm.selectedCardsForComparison.length < 2) {
          vm.error = 'Please select at least 2 cards to compare.';
          return;
        }
        vm.comparisonResult = CardComparisonFactory.compare(vm.selectedCardsForComparison);
      }
    }]);
})();