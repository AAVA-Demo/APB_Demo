(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['$scope', 'UserProfileService', 'CreditCardDataService', function($scope, UserProfileService, CreditCardDataService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.loadingSpend = true;
        CreditCardDataService.getCardSpendAnalysis(card.cardId)
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            vm.loadingSpend = false;
          })
          .catch(function(error) {
            vm.spendAnalysis = null;
            vm.loadingSpend = false;
          });
      };
      function init() {
        UserProfileService.getUserCards()
          .then(function(cardIds) {
            return CreditCardDataService.getCardDetails(cardIds);
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if (cards.length > 0) {
              vm.selectCard(cards[0]);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      init();
    }]);
})();