(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardSelectionController', ['$scope', '$routeParams', '$rootScope', 'CardDetailsService', 'SpendAnalysisService', function($scope, $routeParams, $rootScope, CardDetailsService, SpendAnalysisService) {
      const vm = this;
      vm.selectedCard = null;
      vm.spendSummary = null;
      vm.isLoading = true;
      const cardId = $routeParams.cardId;
      vm.loadCardDetails = function() {
        vm.isLoading = true;
        CardDetailsService.getCardById(cardId).then(function(card) {
          vm.selectedCard = card;
          $rootScope.selectedCard = card;
          return SpendAnalysisService.getCardSpending(cardId);
        }).then(function(summary) {
          vm.spendSummary = summary;
          vm.isLoading = false;
        }, function(error) {
          console.error('Error loading card details:', error);
          vm.isLoading = false;
        });
      };
      vm.loadCardDetails();
    }]);
})();