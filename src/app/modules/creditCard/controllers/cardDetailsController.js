(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('cardDetailsController', ['$routeParams', 'cardManagementService', 'spendAnalysisService', function($routeParams, cardManagementService, spendAnalysisService) {
      const vm = this;
      vm.card = null;
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      function loadCardDetails() {
        vm.loading = true;
        cardManagementService.getCardDetails(cardId)
          .then(function(card) {
            vm.card = card;
            return spendAnalysisService.getMonthlyTrends(cardId);
          })
          .then(function(trends) {
            vm.monthlyTrends = trends;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
          });
      }
      loadCardDetails();
      vm.getUtilizationPercentage = function() {
        if (!vm.card || !vm.card.creditLimit) return 0;
        return ((vm.card.outstandingAmount / vm.card.creditLimit) * 100).toFixed(1);
      };
    }]);
})();