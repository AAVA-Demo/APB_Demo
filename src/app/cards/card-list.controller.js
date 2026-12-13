(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardListController', ['CardManagementService', 'SpendAnalysisService', '$scope', function(CardManagementService, SpendAnalysisService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.selectedCard = null;
      vm.trendData = null;
      vm.comparisonData = null;
      vm.viewTrends = function(cardId) {
        vm.selectedCard = cardId;
        SpendAnalysisService.getMonthlyTrends(cardId).then(function(data) {
          vm.trendData = data;
        });
      };
      vm.loadComparison = function() {
        SpendAnalysisService.getCardComparison().then(function(data) {
          vm.comparisonData = data;
        });
      };
      CardManagementService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        vm.loadComparison();
      });
    }]);
})();