(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['UserProfileService', 'CardDetailsService', 'CardApiService', 'AuthService', '$scope', '$routeParams', '$location', function(UserProfileService, CardDetailsService, CardApiService, AuthService, $scope, $routeParams, $location) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.onCardSelect = function(card) {
        vm.selectedCard = card;
        CardApiService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
          vm.spendAnalysis = analysis;
          $scope.$apply();
        });
        $location.path('/cards/' + card.cardId);
      };
      function loadCards() {
        var userId = AuthService.getUserId();
        UserProfileService.getUserCardMapping(userId).then(function(mapping) {
          return CardDetailsService.getCardDetails(mapping.cardIds);
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          if ($routeParams.cardId) {
            var card = cards.find(function(c) { return c.cardId === $routeParams.cardId; });
            if (card) vm.onCardSelect(card);
          }
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
          $scope.$apply();
        });
      }
      loadCards();
    }]);
})();