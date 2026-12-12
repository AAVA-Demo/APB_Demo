(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardManagementController', ['CardManagementService', 'CardAnalyticsService', '$scope', '$routeParams', '$location', CardManagementController]);
  function CardManagementController(CardManagementService, CardAnalyticsService, $scope, $routeParams, $location) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.spendAnalysis = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    vm.backToList = backToList;
    activate();
    function activate() {
      if ($routeParams.cardId) {
        loadCardDetail($routeParams.cardId);
      } else {
        loadAllCards();
      }
    }
    function loadAllCards() {
      vm.loading = true;
      vm.error = null;
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card load error:', error);
        });
    }
    function loadCardDetail(cardId) {
      vm.loading = true;
      vm.error = null;
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.selectedCard = cards.find(function(c) { return c.cardId === cardId; });
          if (!vm.selectedCard) {
            vm.error = 'Card not found.';
            vm.loading = false;
            return;
          }
          return CardAnalyticsService.getCardSpendAnalysis(cardId);
        })
        .then(function(analysis) {
          vm.spendAnalysis = analysis;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
          console.error('Card detail load error:', error);
        });
    }
    function selectCard(cardId) {
      $location.path('/cards/' + cardId);
    }
    function backToList() {
      $location.path('/cards');
    }
  }
})();