(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').controller('cardManagementCtrl', ['userProfileService', 'creditCardService', 'transactionService', 'cardComparisonService', '$stateParams', '$q', function(userProfileService, creditCardService, transactionService, cardComparisonService, $stateParams, $q) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardSpending = {};
    vm.loading = true;
    vm.error = null;
    vm.comparisonData = [];
    vm.showComparison = false;
    function loadCards() {
      vm.loading = true;
      userProfileService.getUserProfile().then(function(profile) {
        return creditCardService.getCardsByUser(profile.userId);
      }).then(function(cards) {
        vm.cards = cards;
        const spendingPromises = cards.map(function(card) {
          return transactionService.getCardSpending(card.cardId).then(function(spending) {
            vm.cardSpending[card.cardId] = spending;
          });
        });
        return $q.all(spendingPromises);
      }).then(function() {
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card data';
        vm.loading = false;
      });
    }
    function loadCardDetail() {
      if (!$stateParams.cardId) return;
      vm.loading = true;
      creditCardService.getCardById($stateParams.cardId).then(function(card) {
        vm.selectedCard = card;
        return transactionService.getCardSpending(card.cardId);
      }).then(function(spending) {
        vm.cardSpending[vm.selectedCard.cardId] = spending;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }
    vm.compareCards = function() {
      const cardIds = vm.cards.map(function(c) { return c.cardId; });
      cardComparisonService.compareCards(cardIds).then(function(comparison) {
        vm.comparisonData = comparison;
        vm.showComparison = true;
      });
    };
    if ($stateParams.cardId) {
      loadCardDetail();
    } else {
      loadCards();
    }
  }]);
})();