(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardPortfolioController', ['$scope', 'CardManagementService', 'CardComparisonFactory', function($scope, CardManagementService, CardComparisonFactory) {
    var vm = this;
    vm.cards = [];
    vm.metrics = [];
    vm.loading = true;
    vm.error = null;
    vm.filteredCards = [];
    CardManagementService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.filteredCards = cards;
      vm.metrics = CardComparisonFactory.computeMetrics(cards);
      vm.loading = false;
    }).catch(function() {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
    vm.applyFilter = function(filter) {
      if (!filter || !filter.type) {
        vm.filteredCards = vm.cards;
      } else {
        vm.filteredCards = vm.cards.filter(function(card) {
          return card.cardType === filter.type || card.issuer === filter.issuer || card.status === filter.status;
        });
      }
    };
  }]);
})();