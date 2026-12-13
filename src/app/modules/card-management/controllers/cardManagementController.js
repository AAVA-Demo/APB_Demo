(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('cardManagementController', ['$scope', '$routeParams', 'cardDataFactory', 'cardAnalyticsService', function($scope, $routeParams, cardDataFactory, cardAnalyticsService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.cardAnalytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.loading = true;
        cardAnalyticsService.getCardAnalytics(card.cardId)
          .then(function(analytics) {
            vm.cardAnalytics = analytics;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card analytics';
            vm.loading = false;
          });
      };
      function init() {
        cardDataFactory.fetchAllCards()
          .then(function(cards) {
            vm.cards = cards;
            if ($routeParams.cardId) {
              var card = cards.find(function(c) { return c.cardId === $routeParams.cardId; });
              if (card) {
                vm.selectCard(card);
              } else {
                vm.loading = false;
              }
            } else if (cards.length > 0) {
              vm.selectedCard = cards[0];
              vm.loading = false;
            } else {
              vm.loading = false;
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      }
      init();
    }]);
})();