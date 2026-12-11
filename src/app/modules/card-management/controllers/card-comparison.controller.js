(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardComparisonController', ['$location', 'CardApiService', 'CardAggregatorFactory', function($location, CardApiService, CardAggregatorFactory) {
      var vm = this;
      vm.selectedCards = [];
      vm.comparisonMetrics = [];
      vm.loading = true;
      vm.error = null;
      var cardIds = $location.search().ids;
      if (!cardIds) {
        vm.error = 'No cards selected for comparison.';
        vm.loading = false;
        return;
      }
      var ids = cardIds.split(',');
      CardApiService.getCardsByIds(ids)
        .then(function(cards) {
          vm.selectedCards = cards;
          vm.comparisonMetrics = cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              cardType: card.cardType,
              spend: card.monthlySpend,
              limit: card.creditLimit,
              utilization: card.creditLimit > 0 ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(1) : 0
            };
          });
          vm.loading = false;
        })
        .catch(function(err) {
          vm.error = 'Failed to load comparison data.';
          vm.loading = false;
          console.error('Card comparison error:', err);
        });
    }]);
})();