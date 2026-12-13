(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['CardRepositoryService', 'TransactionDataService', 'AuthService', '$scope', '$routeParams', '$location', function(CardRepositoryService, TransactionDataService, AuthService, $scope, $routeParams, $location) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardTransactions = [];
    vm.loading = true;
    vm.error = null;
    vm.loadCards = function() {
      vm.loading = true;
      AuthService.validateUser().then(function() {
        return CardRepositoryService.getUserCards();
      }).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.loadCardDetails = function(cardId) {
      vm.loading = true;
      CardRepositoryService.getCardDetails(cardId).then(function(card) {
        vm.selectedCard = card;
        return TransactionDataService.getTransactionsByCardId(cardId);
      }).then(function(transactions) {
        vm.cardTransactions = transactions;
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        var lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        vm.currentMonthSpend = transactions.filter(function(t) {
          var d = new Date(t.date);
          return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        }).reduce(function(sum, t) { return sum + t.amount; }, 0);
        vm.lastMonthSpend = transactions.filter(function(t) {
          var d = new Date(t.date);
          return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
        }).reduce(function(sum, t) { return sum + t.amount; }, 0);
        vm.yearToDateSpend = transactions.filter(function(t) {
          var d = new Date(t.date);
          return d.getFullYear() === currentYear;
        }).reduce(function(sum, t) { return sum + t.amount; }, 0);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
      });
    };
    if ($routeParams.cardId) {
      vm.loadCardDetails($routeParams.cardId);
    } else {
      vm.loadCards();
    }
  }]);
})();