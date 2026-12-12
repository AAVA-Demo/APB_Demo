(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', 'CardDataService', 'TransactionService', function($scope, $routeParams, CardDataService, TransactionService) {
      var vm = this;
      vm.card = null;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      function init() {
        var cardId = $routeParams.cardId;
        CardDataService.getCardById(cardId).then(function(card) {
          vm.card = card;
          return TransactionService.getCardTransactions(cardId);
        }).then(function(transactions) {
          vm.transactions = transactions;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details.';
          vm.loading = false;
        });
      }
      init();
    }]);
})();