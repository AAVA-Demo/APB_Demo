(function() {
  'use strict';
  angular.module('creditCard.management').controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CardService', 'AuthService', '$scope', '$routeParams', '$location'];
  function CardManagementController(CardService, AuthService, $scope, $routeParams, $location) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.comparisonMode = false;
    vm.selectedCards = [];
    vm.isLoading = false;
    vm.showCardDetails = showCardDetails;
    vm.toggleComparison = toggleComparison;
    vm.selectForComparison = selectForComparison;
    vm.backToList = backToList;
    init();
    function init() {
      const userId = AuthService.getUserId();
      if ($routeParams.cardId) {
        loadCardDetails($routeParams.cardId);
      } else {
        loadUserCards(userId);
      }
    }
    function loadUserCards(userId) {
      vm.isLoading = true;
      CardService.getUserCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        console.error('Error loading cards:', error);
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    function loadCardDetails(cardId) {
      vm.isLoading = true;
      const userId = AuthService.getUserId();
      CardService.getUserCards(userId).then(function(cards) {
        vm.selectedCard = cards.find(function(c) { return c.cardId === cardId; });
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        console.error('Error loading card details:', error);
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    function showCardDetails(cardId) {
      $location.path('/cards/' + cardId);
    }
    function toggleComparison() {
      vm.comparisonMode = !vm.comparisonMode;
      if (!vm.comparisonMode) {
        vm.selectedCards = [];
      }
    }
    function selectForComparison(card) {
      const idx = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else if (vm.selectedCards.length < 3) {
        vm.selectedCards.push(card);
      }
    }
    function backToList() {
      $location.path('/cards');
    }
  }
})();