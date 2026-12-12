(function() {
  'use strict';
  angular.module('cardsModule')
    .controller('MultiCardController', ['$scope', '$routeParams', '$location', 'multiCardService', 'spendAnalysisService', function($scope, $routeParams, $location, multiCardService, spendAnalysisService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.userCards = null;
      vm.selectedCard = null;
      vm.spendData = null;
      vm.cardId = $routeParams.cardId;
      vm.init = function() {
        multiCardService.getUserCards()
          .then(function(cardCollection) {
            vm.userCards = cardCollection.cards;
            $scope.userCards = cardCollection.cards;
            vm.loading = false;
            if (vm.cardId) {
              vm.selectCard(vm.cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
            console.error('Cards error:', error);
          });
      };
      vm.selectCard = function(cardId) {
        vm.selectedCard = multiCardService.selectCard(cardId);
        $scope.selectedCard = vm.selectedCard;
        if (vm.selectedCard) {
          vm.loadSpendAnalysis(cardId);
          if (!vm.cardId) {
            $location.path('/cards/' + cardId);
          }
        }
      };
      vm.loadSpendAnalysis = function(cardId) {
        spendAnalysisService.getCardSpendBreakdown(cardId)
          .then(function(spendData) {
            vm.spendData = spendData;
            $scope.spendData = spendData;
          })
          .catch(function(error) {
            console.error('Spend analysis error:', error);
          });
      };
      vm.backToList = function() {
        $location.path('/cards');
        vm.selectedCard = null;
        vm.spendData = null;
      };
      vm.init();
    }]);
})();