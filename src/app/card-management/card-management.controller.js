(function() {
  'use strict';
  angular.module('cardManagement').controller('CardManagementController', ['CreditCardDataFactory', 'TransactionProcessingService', 'UserProfileService', '$scope', function(CreditCardDataFactory, TransactionProcessingService, UserProfileService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.spendAnalysis = null;
    vm.loading = true;
    vm.error = null;
    vm.searchTerm = '';
    vm.init = function() {
      UserProfileService.getUserProfile().then(function(profile) {
        return CreditCardDataFactory.fetchCards(profile.cardIds);
      }).then(function(cardArray) {
        vm.cards = cardArray;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load card data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      TransactionProcessingService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
        vm.spendAnalysis = analysis;
        $scope.$apply();
      }).catch(function(error) {
        vm.spendAnalysis = null;
        $scope.$apply();
      });
    };
    vm.clearSelection = function() {
      vm.selectedCard = null;
      vm.spendAnalysis = null;
    };
    vm.init();
  }]);
})();