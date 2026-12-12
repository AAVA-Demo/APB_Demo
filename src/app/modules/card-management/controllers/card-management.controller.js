(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardManagementService', 'AuthService', function($scope, $routeParams, $location, CardManagementService, AuthService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      vm.loadAllCards = function() {
        vm.loading = true;
        const userId = AuthService.getUserId();
        CardManagementService.loadAllCards(userId)
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if (vm.cardId) {
              vm.selectCard(vm.cardId);
            }
          })
          .catch(function(err) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
            console.error('Card load error:', err);
          });
      };
      vm.selectCard = function(cardId) {
        const startTime = Date.now();
        CardManagementService.selectCard(cardId)
          .then(function(cardData) {
            vm.selectedCard = cardData;
            const elapsed = Date.now() - startTime;
            console.log('Card selection took ' + elapsed + 'ms');
            if (!vm.cardId) {
              $location.path('/cards/' + cardId);
            }
          })
          .catch(function(err) {
            vm.error = 'Failed to load card details';
            console.error('Card selection error:', err);
          });
      };
      vm.isCardSelected = function(cardId) {
        return vm.selectedCard && vm.selectedCard.cardId === cardId;
      };
      vm.goBack = function() {
        $location.path('/cards');
        vm.selectedCard = null;
      };
      vm.loadAllCards();
    }]);
})();