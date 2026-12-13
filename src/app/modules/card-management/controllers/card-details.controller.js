(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardDetailsController', ['$scope', '$routeParams', '$location', 'CardService', function($scope, $routeParams, $location, CardService) {
      const vm = this;
      vm.card = null;
      vm.spendAnalysis = null;
      vm.isLoading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      
      vm.init = function() {
        vm.loadCardDetails();
      };
      
      vm.loadCardDetails = function() {
        vm.isLoading = true;
        vm.error = null;
        CardService.getCardById(vm.cardId)
          .then(function(card) {
            vm.card = card;
            return CardService.getCardSpendAnalysis(vm.cardId);
          })
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.isLoading = false;
          });
      };
      
      vm.goBack = function() {
        $location.path('/cards');
      };
      
      vm.getUtilizationPercentage = function() {
        if (!vm.card || !vm.card.creditLimit) return 0;
        return ((vm.card.outstandingAmount / vm.card.creditLimit) * 100).toFixed(1);
      };
      
      vm.getSpendChange = function() {
        if (!vm.spendAnalysis) return 0;
        const change = vm.spendAnalysis.currentMonthSpend - vm.spendAnalysis.previousMonthSpend;
        const percentage = (change / vm.spendAnalysis.previousMonthSpend) * 100;
        return percentage.toFixed(1);
      };
      
      vm.init();
    }]);
})();