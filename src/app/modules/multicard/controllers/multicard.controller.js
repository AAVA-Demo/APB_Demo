(function() {
  'use strict';
  angular.module('app.multicard')
    .controller('MultiCardController', ['$scope', 'CardRepositoryService', 'CardTransactionService', 'AuthService', function($scope, CardRepositoryService, CardTransactionService, AuthService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardAnalysis = {};
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.loadCards = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        AuthService.validateUser()
          .then(function() {
            return CardRepositoryService.getUserCards();
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.isLoading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load cards. Please try again.';
            vm.isLoading = false;
            console.error('Card load error:', error);
            $scope.$apply();
          });
      };
      vm.onCardSelect = function(card) {
        vm.selectedCard = card;
        vm.selectedCardAnalysis = {};
        CardTransactionService.getCardSpendAnalysis(card.cardId)
          .then(function(analysis) {
            vm.selectedCardAnalysis = analysis;
            $scope.$apply();
          })
          .catch(function(error) {
            console.error('Failed to load card analysis:', error);
            $scope.$apply();
          });
      };
      vm.loadCards();
    }]);
})();