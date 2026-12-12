(function() {
  'use strict';
  angular.module('creditCardApp.cards').controller('CardManagementController', ['$scope', 'AuthService', 'CardDataServiceCards', 'SpendAnalysisService', function($scope, AuthService, CardDataServiceCards, SpendAnalysisService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.spendingPatterns = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      vm.spendingPatterns = null;
      SpendAnalysisService.getCardSpendingPatterns(card.id).then(function(patterns) {
        vm.spendingPatterns = patterns;
      });
    };
    vm.backToList = function() {
      vm.selectedCard = null;
      vm.spendingPatterns = null;
    };
    AuthService.validateSession().then(function(session) {
      var userId = AuthService.getUserId();
      CardDataServiceCards.getAllCards(userId).then(function(data) {
        vm.cards = data.cards;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    });
  }]);
})();