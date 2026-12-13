(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('MultiCardController', ['$scope', 'UserProfileService', 'CardAggregationFactory', function($scope, UserProfileService, CardAggregationFactory) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      function init() {
        UserProfileService.getUserCards('user123')
          .then(function(cardIds) {
            return CardAggregationFactory.aggregateCards(cardIds);
          })
          .then(function(cards) {
            vm.cards = cards;
            if (cards.length > 0) {
              vm.selectedCard = cards[0];
            }
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      }
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.getCardSpendAnalysis = function(card) {
        if (!card) return {};
        var utilization = card.creditLimit > 0 ? (card.outstandingBalance / card.creditLimit * 100) : 0;
        return {
          monthlySpend: card.monthlySpend,
          creditUtilization: utilization,
          availableCredit: card.availableCredit
        };
      };
      init();
    }]);
})();