(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardManagementController', ['$scope', 'CardDataService', 'CardRepositoryFactory', 'TransactionService', 'AuthService', function($scope, CardDataService, CardRepositoryFactory, TransactionService, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.isLoading = true;
      function loadCards() {
        var userId = AuthService.getUserId();
        var cachedCards = CardRepositoryFactory.getCachedCards();
        if (cachedCards && cachedCards.length > 0) {
          vm.cards = cachedCards;
          vm.isLoading = false;
          return;
        }
        CardDataService.getAllCards(userId).then(function(cards) {
          vm.cards = cards;
          CardRepositoryFactory.cacheCards(cards);
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.error = 'Failed to load cards';
        });
      }
      vm.selectCard = function(cardId) {
        vm.selectedCard = CardRepositoryFactory.getCardById(cardId);
        TransactionService.getCardTransactions(cardId).then(function(transactions) {
          vm.selectedCard.transactions = transactions;
        });
      };
      loadCards();
    }]);
})();