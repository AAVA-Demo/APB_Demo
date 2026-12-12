(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardDetailsController', ['creditCardFactory', 'spendAnalysisService', '$routeParams', '$scope', function(creditCardFactory, spendAnalysisService, $routeParams, $scope) {
    const vm = this;
    vm.card = null;
    vm.spendAnalysis = null;
    vm.loading = true;
    vm.error = null;
    const cardId = $routeParams.cardId;
    vm.loadCardDetails = function() {
      vm.loading = true;
      creditCardFactory.getCardById(cardId).then(function(card) {
        vm.card = card;
        return spendAnalysisService.getCardWiseSpend(cardId);
      }).then(function(spendData) {
        vm.spendAnalysis = spendData;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.loadCardDetails();
  }]);
})();