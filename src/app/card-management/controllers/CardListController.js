(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$interval', '$q', 'CardManagementService', 'SpendAnalysisService', 'AuthService', function($scope, $interval, $q, CardManagementService, SpendAnalysisService, AuthService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.spendData = {};
      vm.selectedCard = null;
      let refreshInterval;
      vm.init = function() {
        if (!AuthService.isAuthenticated()) {
          vm.error = 'You must be logged in to view cards.';
          vm.loading = false;
          return;
        }
        vm.loadCards();
        refreshInterval = $interval(function() {
          vm.loadCards();
        }, 30000);
      };
      vm.loadCards = function() {
        const promises = {
          cards: CardManagementService.getAllCards(),
          spend: SpendAnalysisService.getCardWiseSpend()
        };
        $q.all(promises)
          .then(function(results) {
            vm.cards = results.cards;
            const spendArray = results.spend;
            vm.spendData = {};
            spendArray.forEach(function(spend) {
              vm.spendData[spend.cardId] = spend;
            });
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card data. Please try again.';
            vm.loading = false;
            console.error('Card list error:', error);
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.getSpendForCard = function(cardId) {
        return vm.spendData[cardId] || { monthlySpend: 0, categoryBreakdown: [] };
      };
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.init();
    }]);
})();