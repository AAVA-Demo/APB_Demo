(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardManagementController', ['$scope', 'CardManagementService', 'AuthService', function($scope, CardManagementService, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardDetails = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.loading = true;
        CardManagementService.getCardSpendAnalysis(card.cardId).then(function(details) {
          vm.selectedCardDetails = details;
          $scope.selectedCardDetails = details;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      };
      function init() {
        AuthService.getCurrentUser().then(function(userId) {
          return CardManagementService.getUserCards(userId);
        }).then(function(cards) {
          vm.cards = cards;
          $scope.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
      init();
    }]);
})();