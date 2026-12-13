(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardListController', ['$scope', 'CardService', 'CardTrackingService', function($scope, CardService, CardTrackingService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function loadCards() {
        vm.loading = true;
        CardService.getAllCards()
          .then(function(cards) {
            return CardTrackingService.enrichCardsWithMetrics(cards);
          })
          .then(function(enrichedCards) {
            vm.cards = enrichedCards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      }
      loadCards();
    }]);
})();