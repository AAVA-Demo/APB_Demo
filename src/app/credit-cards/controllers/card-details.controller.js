(function() {
  'use strict';
  angular.module('app.creditCards')
    .controller('CardDetailsController', ['CardManagementService', '$routeParams', '$scope', 'TransactionDataService', function(CardManagementService, $routeParams, $scope, TransactionDataService) {
      var vm = this;
      vm.card = null;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.loadCardDetails = function() {
        vm.loading = true;
        var cardId = $routeParams.cardId;
        CardManagementService.getCardById(cardId).then(function(card) {
          vm.card = card;
          return TransactionDataService.fetchTransactions();
        }).then(function(transactions) {
          vm.transactions = transactions.filter(function(t) { return t.cardId === vm.card.cardId; });
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
        });
      };
      vm.loadCardDetails();
    }]);
})();