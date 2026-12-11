(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardListController', ['$scope', '$location', 'CardManagementService', 'AuthService', function($scope, $location, CardManagementService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.selectedCard = null;
    function init() {
      if (!AuthService.validateSession()) {
        return;
      }
      loadCards();
    }
    function loadCards() {
      var userId = AuthService.getUserId();
      CardManagementService.getUserCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
        console.error('Failed to load cards', error);
      });
    }
    vm.selectCard = function(card) {
      CardManagementService.setSelectedCard(card.cardId);
      $location.path('/cards/' + card.cardId);
    };
    vm.getAvailableCredit = function(card) {
      return card.creditLimit - card.currentBalance;
    };
    vm.getUtilization = function(card) {
      if (card.creditLimit === 0) return 0;
      return ((card.currentBalance / card.creditLimit) * 100).toFixed(1);
    };
    init();
  }]);
})();