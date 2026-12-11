(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CreditCardService', 'CardStateService', 'AuthService', function($scope, $routeParams, $location, CreditCardService, CardStateService, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      function init() {
        vm.loading = true;
        AuthService.validateUser()
          .then(function() {
            return CreditCardService.getAllCards();
          })
          .then(function(cards) {
            vm.cards = cards;
            CardStateService.setCardList(cards);
            if ($routeParams.cardId) {
              vm.selectCard($routeParams.cardId);
            }
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      vm.selectCard = function(cardId) {
        CardStateService.setSelectedCard(cardId);
        vm.loading = true;
        CreditCardService.getCardDetails(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            vm.loading = false;
            if ($location.path().indexOf('/cards/' + cardId) === -1) {
              $location.path('/cards/' + cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
          });
      };
      vm.backToList = function() {
        vm.selectedCard = null;
        CardStateService.setSelectedCard(null);
        $location.path('/cards');
      };
      init();
    }]);
})();