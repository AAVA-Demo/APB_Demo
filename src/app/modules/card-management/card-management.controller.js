(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['CreditCardDataFactory', 'AuthService', '$scope', '$localStorage', function(CreditCardDataFactory, AuthService, $scope, $localStorage) {
      var vm = this;
      vm.cardListState = {
        cards: [],
        selectedCardId: $localStorage.selectedCardId || null,
        isLoading: true
      };
      vm.error = null;
      function init() {
        AuthService.validateUser().then(function() {
          return CreditCardDataFactory.getUserCards();
        }).then(function(response) {
          vm.cardListState.cards = response.data;
          vm.cardListState.isLoading = false;
          if (!vm.cardListState.selectedCardId && vm.cardListState.cards.length > 0) {
            vm.cardListState.selectedCardId = vm.cardListState.cards[0].cardId;
          }
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load cards';
          vm.cardListState.isLoading = false;
          $scope.$apply();
        });
      }
      vm.setSelectedCard = function(cardId) {
        vm.cardListState.selectedCardId = cardId;
        $localStorage.selectedCardId = cardId;
      };
      vm.isSelected = function(cardId) {
        return vm.cardListState.selectedCardId === cardId;
      };
      vm.getSelectedCard = function() {
        return vm.cardListState.cards.find(function(card) {
          return card.cardId === vm.cardListState.selectedCardId;
        });
      };
      init();
    }]);
})();