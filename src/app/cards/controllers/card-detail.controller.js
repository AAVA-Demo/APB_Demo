(function() {
  'use strict';
  angular.module('app.cards')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardRepositoryService', 'CardSpendAnalysisFactory', 'CreditCardDataService', function($scope, $routeParams, CardRepositoryService, CardSpendAnalysisFactory, CreditCardDataService) {
      const vm = this;
      vm.card = null;
      vm.spendSummary = null;
      vm.transactions = [];
      vm.isLoading = false;
      vm.error = null;
      vm.loadCardDetail = function() {
        vm.isLoading = true;
        vm.error = null;
        const cardId = $routeParams.cardId;
        CardRepositoryService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            vm.spendSummary = CardSpendAnalysisFactory.calculateSpendSummary(card);
            return CreditCardDataService.getTransactionsByCard(cardId);
          })
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.isLoading = false;
          });
      };
      vm.loadCardDetail();
    }]);
})();