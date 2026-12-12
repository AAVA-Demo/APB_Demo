(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('cardDetailController', ['$scope', '$routeParams', 'cardService', 'spendAnalysisService', function($scope, $routeParams, cardService, spendAnalysisService) {
      const vm = this;
      vm.card = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      cardService.getCardById(cardId).then(function(card) {
        vm.card = card;
        return spendAnalysisService.getCardSpendDetail(cardId);
      }).then(function(spendData) {
        vm.spendAnalysis = spendData;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
      vm.getUtilization = function() {
        if (!vm.card || !vm.card.creditLimit || vm.card.creditLimit === 0) return 0;
        return ((vm.card.creditLimit - vm.card.availableCredit) / vm.card.creditLimit * 100).toFixed(2);
      };
    }]);
})();