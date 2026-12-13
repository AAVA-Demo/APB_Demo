(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailsController', ['$routeParams', 'CardService', 'CardSpendAnalysisService', function($routeParams, CardService, CardSpendAnalysisService) {
      const vm = this;
      vm.card = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      function loadCardDetails() {
        CardService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            return CardSpendAnalysisService.getCardSpendAnalysis(cardId);
          })
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details.';
            vm.loading = false;
          });
      }
      loadCardDetails();
    }]);
})();