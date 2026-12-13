(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardService', 'TransactionService', function($scope, $routeParams, CardService, TransactionService) {
      const vm = this;
      vm.card = {};
      vm.spendSummary = {};
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      function loadCardDetails() {
        vm.loading = true;
        CardService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            return TransactionService.getCardSpend(cardId);
          })
          .then(function(spendData) {
            vm.spendSummary = spendData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
          });
      }
      loadCardDetails();
    }]);
})();