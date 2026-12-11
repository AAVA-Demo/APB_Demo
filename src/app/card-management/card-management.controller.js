(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['$scope', '$routeParams', '$location', 'AuthService', 'CardManagementService', 'CardRepositoryFactory', 'CardAnalysisService', CardManagementController]);
  function CardManagementController($scope, $routeParams, $location, AuthService, CardManagementService, CardRepositoryFactory, CardAnalysisService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardAnalysis = null;
    vm.loading = true;
    vm.error = null;
    vm.sortBy = 'cardName';
    vm.filterCategory = '';
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.sortCards = function(field) {
      vm.sortBy = field;
    };
    function loadCards() {
      AuthService.validateSession().then(function(userId) {
        CardManagementService.getCardsByUser(userId).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      });
    }
    function loadCardDetail(cardId) {
      CardRepositoryFactory.getCardById(cardId).then(function(card) {
        vm.selectedCard = card;
        vm.selectedCard.utilizationRate = card.creditLimit > 0 ? ((card.balance / card.creditLimit) * 100).toFixed(2) : 0;
        vm.cardAnalysis = CardAnalysisService.analyzeCard(vm.selectedCard);
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }
    if ($routeParams.cardId) {
      loadCardDetail($routeParams.cardId);
    } else {
      loadCards();
    }
  }
})();