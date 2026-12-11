(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CreditCardDataFactory', 'AuthService', CardManagementController]);
  function CardManagementController($scope, $routeParams, $location, CreditCardDataFactory, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardSummary = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      if (!AuthService.validateSession()) {
        $location.path('/login');
        return;
      }
      if ($routeParams.cardId) {
        vm.loadCardDetail($routeParams.cardId);
      } else {
        vm.loadAllCards();
      }
    };
    vm.loadAllCards = function() {
      vm.loading = true;
      CreditCardDataFactory.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    };
    vm.loadCardDetail = function(cardId) {
      vm.loading = true;
      CreditCardDataFactory.getAllCards().then(function(cards) {
        vm.selectedCard = cards.find(function(c) { return c.cardId === cardId; });
        if (!vm.selectedCard) {
          vm.error = 'Card not found';
          vm.loading = false;
          return;
        }
        return CreditCardDataFactory.getCardSpendSummary(cardId);
      }).then(function(summary) {
        vm.cardSummary = summary;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.backToList = function() {
      $location.path('/cards');
    };
    vm.init();
  }
})();