(function() {
  'use strict';
  angular.module('multiCardModule')
    .controller('MultiCardController', ['$scope', 'CardService', 'CardInfoFactory', 'AuthService', function($scope, CardService, CardInfoFactory, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.totalCards = 0;
      vm.isLoading = true;
      function loadCards() {
        var userId = AuthService.getUserId();
        CardService.getAllUserCards(userId).then(function(cards) {
          vm.cards = cards;
          vm.totalCards = cards.length;
          CardInfoFactory.cacheCards(cards);
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.error = 'Failed to load cards';
        });
      }
      vm.selectCard = function(cardId) {
        vm.selectedCard = CardInfoFactory.getCardById(cardId);
      };
      loadCards();
    }]);
})();