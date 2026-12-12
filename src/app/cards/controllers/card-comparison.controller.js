(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardComparisonController', ['$scope', 'CardService', '$filter', function($scope, CardService, $filter) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparisonMetrics = {};
    vm.loading = true;
    CardService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    });
    vm.toggleCardSelection = function(card) {
      var index = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        vm.selectedCards.push(card);
      }
      vm.calculateMetrics();
    };
    vm.isSelected = function(card) {
      return vm.selectedCards.some(function(c) { return c.cardId === card.cardId; });
    };
    vm.calculateMetrics = function() {
      if (vm.selectedCards.length === 0) {
        vm.comparisonMetrics = {};
        return;
      }
      var totalLimit = 0, totalSpend = 0, totalBalance = 0;
      vm.selectedCards.forEach(function(card) {
        totalLimit += card.creditLimit;
        totalSpend += card.monthlySpend;
        totalBalance += card.currentBalance;
      });
      vm.comparisonMetrics = {
        totalLimit: totalLimit,
        totalSpend: totalSpend,
        totalBalance: totalBalance,
        utilizationRate: ((totalBalance / totalLimit) * 100).toFixed(2)
      };
    };
  }]);
})();