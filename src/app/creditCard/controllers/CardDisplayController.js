(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardDisplayController', ['$scope', '$routeParams', 'CreditCardDataService', 'TransactionDataService', function($scope, $routeParams, CreditCardDataService, TransactionDataService) {
    var vm = this;
    vm.selectedCard = null;
    vm.transactions = [];
    vm.loading = true;
    vm.error = null;
    var cardId = $routeParams.cardId;
    function loadCardDetails() {
      vm.loading = true;
      CreditCardDataService.getCardDetails(cardId).then(function(card) {
        vm.selectedCard = card;
        return TransactionDataService.getTransactions('user-001', {});
      }).then(function(transactions) {
        vm.transactions = transactions.filter(function(txn) {
          return txn.cardId === cardId;
        });
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }
    loadCardDetails();
  }]);
})();