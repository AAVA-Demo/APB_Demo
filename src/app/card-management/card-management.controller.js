(function() {
  'use strict';
  angular.module('cardManagement.module').controller('CardManagementController', ['CardManagementService', '$scope', '$routeParams', '$location', function(CardManagementService, $scope, $routeParams, $location) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.comparison = null;
    vm.loading = true;
    function loadCards() {
      CardManagementService.getUserCards('user123').then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      $location.path('/cards/' + card.cardId);
    };
    vm.compareCards = function() {
      var cardIds = vm.cards.map(function(c) { return c.cardId; });
      CardManagementService.compareCards(cardIds).then(function(data) {
        vm.comparison = data;
      });
    };
    if ($routeParams.id) {
      CardManagementService.getUserCards('user123').then(function(cards) {
        vm.selectedCard = cards.find(function(c) { return c.cardId === $routeParams.id; });
        vm.loading = false;
      });
    } else {
      loadCards();
    }
  }]);
})();