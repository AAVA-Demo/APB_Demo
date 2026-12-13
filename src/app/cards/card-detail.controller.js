(function() {
  'use strict';
  angular.module('app.cards').controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CreditCardService', 'TransactionService', 'AnalyticsEngineService', function($scope, $routeParams, $location, CreditCardService, TransactionService, AnalyticsEngineService) {
    var vm = this;
    vm.loading = true;
    vm.card = null;
    vm.transactions = [];
    vm.analytics = null;
    vm.error = null;
    vm.goBack = function() {
      $location.path('/cards');
    };
    var cardId = $routeParams.cardId;
    CreditCardService.getCardById(cardId).then(function(card) {
      vm.card = card;
      return TransactionService.getTransactions('user123', null);
    }).then(function(transactions) {
      vm.transactions = transactions.filter(function(t) { return t.cardId === cardId; });
      var dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        to: new Date()
      };
      return AnalyticsEngineService.getSpendingInsights(dateRange);
    }).then(function(analytics) {
      var cardTransactions = vm.transactions;
      var categoryMap = {};
      cardTransactions.forEach(function(t) {
        if (!categoryMap[t.category]) categoryMap[t.category] = 0;
        categoryMap[t.category] += t.amount;
      });
      vm.analytics = {
        categorySpending: Object.keys(categoryMap).map(function(cat) {
          return {category: cat, totalAmount: categoryMap[cat]};
        }),
        totalSpend: cardTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0)
      };
      vm.loading = false;
      $scope.$apply();
    }).catch(function(err) {
      vm.error = 'Failed to load card details';
      vm.loading = false;
      $scope.$apply();
    });
  }]);
})();