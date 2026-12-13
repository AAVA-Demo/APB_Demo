(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['$scope', '$q', 'UserAccountService', 'CardRepositoryService', 'SpendCalculationService', function($scope, $q, UserAccountService, CardRepositoryService, SpendCalculationService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCard = null;
    vm.filterType = '';
    vm.sortBy = 'cardName';
    vm.init = function() {
      vm.loading = true;
      UserAccountService.getCurrentUser().then(function(user) {
        vm.currentUser = user;
        return CardRepositoryService.getCardsByUser(user.userId);
      }).then(function(cards) {
        vm.cards = cards;
        var promises = cards.map(function(card) {
          return SpendCalculationService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
            card.spendAnalysis = analysis;
            card.creditUtilization = ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2);
            return card;
          }).catch(function() {
            card.spendAnalysis = null;
            card.creditUtilization = 0;
            return card;
          });
        });
        return $q.all(promises);
      }).then(function(cardsWithAnalysis) {
        vm.cards = cardsWithAnalysis;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
    vm.getFilteredCards = function() {
      var filtered = vm.cards;
      if (vm.filterType) {
        filtered = filtered.filter(function(card) {
          return card.cardType === vm.filterType;
        });
      }
      return filtered;
    };
    vm.getUtilizationColor = function(utilization) {
      if (utilization < 30) return '#2ecc71';
      if (utilization < 70) return '#f39c12';
      return '#e74c3c';
    };
    vm.init();
  }]);
})();