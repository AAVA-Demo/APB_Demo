(function() {
  'use strict';
  angular.module('multiCardManagement')
    .controller('CardListController', ['$scope', 'CardDataService', function($scope, CardDataService) {
      const vm = this;
      vm.cards = [];
      vm.comparison = [];
      vm.loading = true;
      vm.error = null;
      vm.showComparison = false;
      vm.init = function() {
        CardDataService.getMockCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      };
      vm.compareCards = function() {
        vm.comparison = vm.cards.map(function(card) {
          return {
            cardId: card.cardId,
            cardNumber: card.cardNumber,
            cardType: card.cardType,
            utilizationRate: ((card.outstandingBalance / card.creditLimit) * 100).toFixed(2),
            spendRate: ((card.monthlySpend / card.creditLimit) * 100).toFixed(2),
            monthlySpend: card.monthlySpend,
            creditLimit: card.creditLimit
          };
        });
        vm.showComparison = true;
      };
      vm.init();
    }]);
})();