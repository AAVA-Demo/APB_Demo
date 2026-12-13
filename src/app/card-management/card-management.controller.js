(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardService', 'TransactionHistoryFactory', function($scope, $routeParams, $location, CardService, TransactionHistoryFactory) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.spendAnalysis = null;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      const userId = 'user123';
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.backToList = function() {
        $location.path('/cards');
      };
      function loadCards() {
        CardService.getUserCards(userId)
          .then(function(data) {
            vm.cards = data;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
            $scope.$apply();
          });
      }
      function loadCardDetails(cardId) {
        vm.loading = true;
        CardService.getCardDetails(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            return CardService.getCardSpendAnalysis(cardId);
          })
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            return TransactionHistoryFactory.getTransactions(cardId);
          })
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
            $scope.$apply();
          });
      }
      if ($routeParams.cardId) {
        loadCardDetails($routeParams.cardId);
      } else {
        loadCards();
      }
    }]);
  CardManagementController.$inject = ['$scope', '$routeParams', '$location', 'CardService', 'TransactionHistoryFactory'];
})();