(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardDetailsController', ['$scope', '$routeParams', 'CardDetailsService', 'CardAnalyticsService', function($scope, $routeParams, CardDetailsService, CardAnalyticsService) {
      const vm = this;
      vm.selectedCard = null;
      vm.spendSummary = null;
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      CardDetailsService.getCardDetails(cardId)
        .then(function(card) {
          vm.selectedCard = card;
          return CardAnalyticsService.getCardSpend(cardId);
        })
        .then(function(spendSummary) {
          vm.spendSummary = spendSummary;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
    }]);
})();