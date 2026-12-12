(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardManagementService', 'CardAnalyticsService', 'TransactionService', function($scope, $routeParams, CardManagementService, CardAnalyticsService, TransactionService) {
      var vm = this;
      vm.card = null;
      vm.metrics = null;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      var cardId = $routeParams.cardId;
      CardManagementService.getCardById(cardId)
        .then(function(card) {
          vm.card = card;
          return CardAnalyticsService.getCardMetrics(cardId);
        })
        .then(function(metrics) {
          vm.metrics = metrics;
          return TransactionService.getCardTransactions(cardId);
        })
        .then(function(transactions) {
          vm.transactions = transactions;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
    }]);
})();