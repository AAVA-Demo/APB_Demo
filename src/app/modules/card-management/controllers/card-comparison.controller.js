(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardComparisonController', ['$scope', 'CardService', 'CardTrackingService', function($scope, CardService, CardTrackingService) {
      const vm = this;
      vm.cards = [];
      vm.comparisonData = [];
      vm.loading = true;
      vm.error = null;
      function loadComparisonData() {
        vm.loading = true;
        CardService.getAllCards()
          .then(function(cards) {
            return CardTrackingService.enrichCardsWithMetrics(cards);
          })
          .then(function(enrichedCards) {
            vm.cards = enrichedCards;
            vm.comparisonData = enrichedCards.map(function(card) {
              return {
                cardId: card.cardId,
                cardName: card.cardName,
                utilizationPercent: parseFloat(card.utilizationPercent),
                spendToLimitRatio: CardTrackingService.calculateSpendToLimitRatio(card),
                monthlySpend: card.monthlySpend,
                availableCredit: card.availableCredit
              };
            });
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load comparison data';
            vm.loading = false;
          });
      }
      loadComparisonData();
    }]);
})();