(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CreditCardDataService', 'TransactionDataService', function($scope, $routeParams, CreditCardDataService, TransactionDataService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.card = null;
      vm.transactions = [];
      vm.categorySpending = [];
      vm.loadCardDetails = function() {
        vm.loading = true;
        var cardId = $routeParams.cardId;
        CreditCardDataService.fetchCardById(cardId).then(function(card) {
          vm.card = card;
          return TransactionDataService.fetchTransactions(cardId);
        }).then(function(data) {
          vm.transactions = data.transactions;
          vm.categorySpending = data.categorySpending;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Unable to load card details. Please try again.';
          vm.loading = false;
        });
      };
      vm.loadCardDetails();
    }]);
})();