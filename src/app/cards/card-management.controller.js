(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['CardManagementService', '$scope', '$routeParams', '$location', function(CardManagementService, $scope, $routeParams, $location) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      function loadCards() {
        vm.loading = true;
        CardManagementService.getUserCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          if ($routeParams.cardId) {
            vm.selectCard($routeParams.cardId);
          }
        }).catch(function(err) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
      vm.selectCard = function(cardId) {
        vm.selectedCard = null;
        vm.spendAnalysis = null;
        CardManagementService.getCardDetails(cardId).then(function(card) {
          vm.selectedCard = card;
          return CardManagementService.getCardSpendAnalysis(cardId);
        }).then(function(analysis) {
          vm.spendAnalysis = analysis;
        }).catch(function(err) {
          vm.error = 'Failed to load card details';
        });
      };
      vm.isCardActive = function(cardId) {
        return vm.selectedCard && vm.selectedCard.cardId === cardId;
      };
      vm.goToCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      loadCards();
    }]);
})();