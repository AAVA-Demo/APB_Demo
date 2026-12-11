(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardDetailsController', ['$scope', '$routeParams', 'CardManagementService', 'AuthService', function($scope, $routeParams, CardManagementService, AuthService) {
    var vm = this;
    vm.card = null;
    vm.spendSummary = null;
    vm.loading = true;
    function init() {
      if (!AuthService.validateSession()) {
        return;
      }
      var cardId = $routeParams.cardId;
      loadCardDetails(cardId);
    }
    function loadCardDetails(cardId) {
      CardManagementService.getCardById(cardId).then(function(card) {
        vm.card = card;
        return CardManagementService.getCardSpendSummary(cardId);
      }).then(function(summary) {
        vm.spendSummary = summary;
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
        console.error('Failed to load card details', error);
      });
    }
    vm.getAvailableCredit = function() {
      if (!vm.card) return 0;
      return vm.card.creditLimit - vm.card.currentBalance;
    };
    init();
  }]);
})();