(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', 'UserProfileService', 'CardDataService', 'CardComparisonFactory', 'AuthService', function($scope, UserProfileService, CardDataService, CardComparisonFactory, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.comparisonMode = false;
      vm.selectedForComparison = [];
      vm.comparisonResults = [];
      vm.loading = true;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        CardDataService.getCardDetails(card.cardId).then(function(details) {
          vm.selectedCard = details;
        });
      };
      vm.toggleComparisonSelect = function(card) {
        var idx = vm.selectedForComparison.findIndex(function(c) { return c.cardId === card.cardId; });
        if (idx > -1) {
          vm.selectedForComparison.splice(idx, 1);
        } else {
          vm.selectedForComparison.push(card);
        }
      };
      vm.isSelectedForComparison = function(card) {
        return vm.selectedForComparison.some(function(c) { return c.cardId === card.cardId; });
      };
      vm.activateComparison = function() {
        if (vm.selectedForComparison.length >= 2) {
          vm.comparisonResults = CardComparisonFactory.compareCards(vm.selectedForComparison);
          vm.comparisonMode = true;
        }
      };
      vm.clearComparison = function() {
        vm.comparisonMode = false;
        vm.selectedForComparison = [];
        vm.comparisonResults = [];
      };
      function init() {
        var userId = AuthService.getUserId();
        UserProfileService.getUserCards(userId).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        });
      }
      init();
    }]);
})();