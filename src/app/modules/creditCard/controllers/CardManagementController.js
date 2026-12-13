(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardManagementController', ['$scope', 'CardAggregationService', 'TransactionHistoryService', function($scope, CardAggregationService, TransactionHistoryService) {
      var vm = this;
      vm.cards = [];
      vm.spendAnalysis = {};
      vm.loading = true;
      vm.error = null;
      vm.selectedCard = null;
      vm.init = function() {
        CardAggregationService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            $scope.cards = cards;
            var cardIds = cards.map(function(card) { return card.cardId; });
            return TransactionHistoryService.getSpendAnalysis(cardIds);
          })
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            $scope.spendAnalysis = analysis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card data. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.init();
    }]);
})();